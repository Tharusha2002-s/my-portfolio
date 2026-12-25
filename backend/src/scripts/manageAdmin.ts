import "dotenv/config";
import bcrypt from "bcryptjs";
import prisma from "../lib/prisma";

const USAGE = `Usage:
  npm run admin:manage                                   List admin accounts
  ADMIN_PASSWORD=... npm run admin:manage -- set <username> <email> [name]
                                                         Create an admin or reset its password`;

const MIN_PASSWORD_LENGTH = 10;

async function listAdmins() {
  const admins = await prisma.admin.findMany({
    select: { id: true, username: true, email: true, name: true, role: true, updatedAt: true },
  });
  console.log("Current admins:", JSON.stringify(admins, null, 2));
}

async function setAdmin(args: string[]) {
  const [usernameArg, emailArg, nameArg] = args;
  // Read from the environment so the password never lands in source control or shell arguments.
  const password = process.env.ADMIN_PASSWORD;

  if (!usernameArg || !emailArg || !password) {
    throw new Error(`Username, email and the ADMIN_PASSWORD variable are required.\n\n${USAGE}`);
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error(`ADMIN_PASSWORD must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
  }

  // The login endpoint compares lowercase identifiers.
  const username = usernameArg.toLowerCase();
  const email = emailArg.toLowerCase();
  const passwordHash = await bcrypt.hash(password, 12);

  const existing = await prisma.admin.findFirst({ where: { OR: [{ email }, { username }] } });
  const admin = existing
    ? await prisma.admin.update({
        where: { id: existing.id },
        data: { username, email, passwordHash, ...(nameArg ? { name: nameArg } : {}) },
      })
    : await prisma.admin.create({
        data: { username, email, passwordHash, name: nameArg || usernameArg },
      });

  console.log(`Admin ${existing ? "updated" : "created"}: ${admin.username} <${admin.email}>`);
}

async function main() {
  const [action = "list", ...rest] = process.argv.slice(2);
  if (action === "list") return listAdmins();
  if (action === "set") return setAdmin(rest);
  throw new Error(USAGE);
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
