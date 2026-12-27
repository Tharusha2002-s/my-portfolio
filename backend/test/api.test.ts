/**
 * End-to-end API tests. They write to the database, so they only run against a local one:
 *   TEST_DATABASE_URL=postgresql://... npm test
 */
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import type { PrismaClient } from "@prisma/client";

const databaseUrl = process.env.TEST_DATABASE_URL;
if (!databaseUrl || !["localhost", "127.0.0.1"].includes(new URL(databaseUrl).hostname)) {
  throw new Error("Set TEST_DATABASE_URL to a disposable database on localhost to run these tests.");
}

const PORT = "5099";
const BASE = `http://127.0.0.1:${PORT}/api`;
const PASSWORD = "correct-horse-battery";
const RUN = `test-${Date.now()}`;

Object.assign(process.env, {
  DATABASE_URL: databaseUrl,
  DIRECT_URL: databaseUrl,
  NODE_ENV: "production",
  PORT,
  FRONTEND_URL: "https://portfolio.example",
  JWT_SECRET: "test-secret-test-secret-test-secret-test",
  INTERNAL_API_SECRET: "internal-test-secret",
});

let prisma: PrismaClient;
let token = "";
let ipCounter = 0;

/** Each call uses its own visitor IP unless one is given, so tests do not rate-limit each other. */
async function call(
  path: string,
  { method = "GET", body, auth = false, ip, headers = {} }: {
    method?: string; body?: unknown; auth?: boolean; ip?: string; headers?: Record<string, string>;
  } = {}
) {
  const response = await fetch(BASE + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      "x-internal-secret": "internal-test-secret",
      "x-client-ip": ip ?? `${RUN}-${ipCounter++}`,
      ...(auth ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  });
  return { status: response.status, headers: response.headers, json: await response.json().catch(() => null) };
}

const inquiry = { name: RUN, email: "Visitor@Example.com", subject: "Hello", message: "A message long enough." };

before(async () => {
  const bcrypt = (await import("bcryptjs")).default;
  prisma = (await import("../src/lib/prisma")).default;
  await prisma.admin.create({
    data: { username: RUN, email: `${RUN}@example.com`, name: "Test", passwordHash: await bcrypt.hash(PASSWORD, 4) },
  });
  await import("../src/server");
  for (let i = 0; i < 50; i++) {
    if (await fetch(`${BASE}/health`).then((r) => r.ok, () => false)) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("API did not start");
});

after(async () => {
  await prisma.admin.deleteMany({ where: { username: RUN } });
  await prisma.contactMessage.deleteMany({ where: { name: RUN } });
  await prisma.$disconnect();
  setTimeout(() => process.exit(), 100).unref();
});

test("health reports the database and sends security headers", async () => {
  const res = await call("/health");
  assert.equal(res.status, 200);
  assert.equal(res.json.database, "connected");
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  assert.equal(res.headers.get("x-powered-by"), null);
});

test("CORS only allows the configured frontend", async () => {
  const allowed = await call("/health", { headers: { Origin: "https://portfolio.example" } });
  assert.equal(allowed.headers.get("access-control-allow-origin"), "https://portfolio.example");
  const denied = await call("/health", { headers: { Origin: "https://evil.example" } });
  assert.equal(denied.headers.get("access-control-allow-origin"), null);
});

test("admin routes reject missing and forged tokens", async () => {
  const routes: [string, string][] = [
    ["GET", "/contact/messages"], ["GET", "/stats/dashboard"], ["GET", "/auth/me"],
    ["POST", "/projects"], ["PUT", "/projects/x"], ["DELETE", "/projects/x"],
    ["POST", "/skills"], ["PUT", "/skills/x"], ["DELETE", "/skills/x"], ["PUT", "/content"],
  ];
  const jwt = (await import("jsonwebtoken")).default;
  const forged = jwt.sign({ id: "x", role: "SUPER_ADMIN" }, "fallback-secret-key-tharusha-portfolio");
  for (const [method, path] of routes) {
    assert.equal((await call(path, { method })).status, 401, `${method} ${path}`);
    assert.equal((await call(path, { method, headers: { Authorization: `Bearer ${forged}` } })).status, 401);
  }
});

test("login rejects bad credentials and accepts good ones", async () => {
  for (const body of [{}, { identifier: RUN, password: "wrong" }, { identifier: "nobody", password: PASSWORD }, { identifier: RUN, password: { $ne: 1 } }]) {
    const res = await call("/auth/login", { method: "POST", body });
    assert.ok([400, 401].includes(res.status), `got ${res.status}`);
  }
  const res = await call("/auth/login", { method: "POST", body: { identifier: RUN, password: PASSWORD } });
  assert.equal(res.status, 200);
  assert.equal(res.json.admin.passwordHash, undefined);
  token = res.json.token;
  assert.equal((await call("/auth/me", { auth: true })).json.admin.username, RUN);
});

test("login is rate limited per visitor", async () => {
  const attempt = (ip: string) => call("/auth/login", { method: "POST", ip, body: { identifier: "nobody", password: "x" } });
  const statuses = [];
  for (let i = 0; i < 11; i++) statuses.push((await attempt(`${RUN}-brute`)).status);
  assert.deepEqual(statuses, [...Array(10).fill(401), 429]);
  assert.equal((await attempt(`${RUN}-other`)).status, 401);
});

test("contact form validates, stores, and catches bots", async () => {
  const post = (body: unknown) => call("/contact", { method: "POST", body });
  assert.equal((await post({ ...inquiry, name: "" })).status, 400);
  assert.equal((await post({ ...inquiry, email: "nope" })).status, 400);
  assert.equal((await post({ ...inquiry, message: "short" })).status, 400);
  assert.equal((await post({ ...inquiry, message: "x".repeat(5001) })).status, 400);
  assert.equal((await post("{not json")).status, 400);
  assert.equal((await post({ ...inquiry, message: "x".repeat(150_000) })).status, 413);

  assert.equal((await post({ ...inquiry, website: "http://spam.example" })).status, 201);
  assert.equal(await prisma.contactMessage.count({ where: { name: RUN } }), 0);

  assert.equal((await post({ ...inquiry, subject: "" })).status, 201);
  const saved = await prisma.contactMessage.findFirstOrThrow({ where: { name: RUN } });
  assert.equal(saved.email, "visitor@example.com");
  assert.equal(saved.subject, "Portfolio inquiry");
});

test("contact form is rate limited even for simultaneous requests", async () => {
  const ip = `${RUN}-flood`;
  const results = await Promise.all(
    Array.from({ length: 8 }, () => call("/contact", { method: "POST", ip, body: { ...inquiry, website: "bot" } }))
  );
  assert.equal(results.filter((r) => r.status === 429).length, 3);
});

test("messages can be searched, updated and deleted", async () => {
  const { id } = await prisma.contactMessage.findFirstOrThrow({ where: { name: RUN } });
  const found = await call(`/contact/messages?search=${RUN.toUpperCase()}`, { auth: true });
  assert.equal(found.json.data.length, 1);
  const injected = await call(`/contact/messages?search=${encodeURIComponent("' OR 1=1 --")}`, { auth: true });
  assert.equal(injected.json.data.length, 0);
  assert.equal((await call(`/contact/messages/${id}`, { method: "PATCH", auth: true, body: { status: "bogus" } })).status, 400);
  assert.equal((await call(`/contact/messages/${id}`, { method: "PATCH", auth: true, body: { status: "READ" } })).json.data.status, "READ");
  assert.equal((await call(`/contact/messages/${id}`, { method: "DELETE", auth: true })).status, 200);
  assert.equal((await call(`/contact/messages/${id}`, { method: "DELETE", auth: true })).status, 404);
});

test("project CRUD keeps the image and rejects unsafe links", async () => {
  const project = { title: RUN, description: "d", category: "Test", technologies: "React, Node.js", image: "/projects/a.jpg", github: "https://github.com/x/y" };
  for (const bad of [{ github: "javascript:alert(1)" }, { demo: "not a url" }, { image: "//evil.example/x" }]) {
    assert.equal((await call("/projects", { method: "POST", auth: true, body: { ...project, ...bad } })).status, 400);
  }
  const created = await call("/projects", { method: "POST", auth: true, body: project });
  assert.equal(created.status, 201);
  const { id } = created.json.data;
  const loaded = (await call(`/projects/${id}`)).json.data;
  assert.equal(loaded.image, "/projects/a.jpg");
  assert.deepEqual(loaded.technologies, ["React", "Node.js"]);
  const updated = await call(`/projects/${id}`, { method: "PUT", auth: true, body: { featured: false } });
  assert.equal(updated.json.data.featured, false);
  assert.equal(updated.json.data.image, "/projects/a.jpg");
  assert.equal((await call(`/projects/${id}`, { method: "DELETE", auth: true })).status, 200);
  assert.equal((await call(`/projects/${id}`)).status, 404);
});

test("skill CRUD clamps proficiency", async () => {
  const created = await call("/skills", { method: "POST", auth: true, body: { category: "Test", name: RUN, proficiency: 400 } });
  assert.equal(created.status, 201);
  assert.equal(created.json.data.proficiency, 100);
  const { id } = created.json.data;
  assert.equal((await call(`/skills/${id}`, { method: "PUT", auth: true, body: { name: `${RUN}b` } })).json.data.name, `${RUN}b`);
  assert.equal((await call(`/skills/${id}`, { method: "DELETE", auth: true })).status, 200);
  assert.equal((await call(`/skills/${id}`, { method: "DELETE", auth: true })).status, 404);
});

test("site content is validated, saved and reset", async () => {
  const save = (values: unknown) => call("/content", { method: "PUT", auth: true, body: { values } });
  for (const values of [
    null, [], { unknown: "x" }, { heroTitle: 5 }, { heroTitle: "x".repeat(2001) }, { email: "nope" },
    { linkedin: "javascript:alert(1)" }, { linkedin: "https://evil.example/linkedin.com" }, { github: "https://notgithub.com/x" },
  ]) assert.equal((await save(values)).status, 400, JSON.stringify(values)?.slice(0, 60));

  const before = (await call("/content")).json.data;
  const saved = await save({ email: "new@example.com", linkedin: "https://www.linkedin.com/in/someone/", heroTitle: `  ${RUN}  ` });
  assert.equal(saved.status, 200);
  const loaded = (await call("/content")).json.data;
  assert.equal(loaded.heroTitle, RUN);
  assert.equal(loaded.email, "new@example.com");
  // One bad field must not save the others.
  assert.equal((await save({ heroTitle: "changed", email: "nope" })).status, 400);
  assert.equal((await call("/content")).json.data.heroTitle, RUN);

  await save({ email: before.email ?? "", linkedin: before.linkedin ?? "", heroTitle: before.heroTitle ?? "" });
  assert.deepEqual((await call("/content")).json.data, before);
});

test("password change checks the current password and length", async () => {
  const change = (currentPassword: string, newPassword: string) =>
    call("/auth/change-password", { method: "POST", auth: true, body: { currentPassword, newPassword } });
  assert.equal((await change("wrong", "long-enough-password")).status, 400);
  assert.equal((await change(PASSWORD, "short")).status, 400);
  assert.equal((await change(PASSWORD, "long-enough-password")).status, 200);
  assert.equal((await call("/auth/login", { method: "POST", body: { identifier: RUN, password: "long-enough-password" } })).status, 200);
});
