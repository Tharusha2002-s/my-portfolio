import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { env } from "./lib/env";
import authRoutes from "./routes/authRoutes";
import projectRoutes from "./routes/projectRoutes";
import messageRoutes from "./routes/messageRoutes";
import statsRoutes from "./routes/statsRoutes";
import skillRoutes from "./routes/skillRoutes";
import contentRoutes from "./routes/contentRoutes";
import prisma from "./lib/prisma";

// Create Express application instance
const app = express();
const PORT = env.port;

// One reverse proxy (Nginx or Vercel) sits in front of the API; trust it for the client IP.
app.set("trust proxy", 1);
app.disable("x-powered-by");

// ==========================================
// Middlewares
// ==========================================

// 0. Security Headers (Industry standard protection against sniffing, clickjacking & XSS)
app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Strict-Transport-Security", "max-age=63072000");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// 1. CORS: only the configured frontend, plus any localhost port during development
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);
      const isLocal = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
      callback(null, env.allowedOrigins.includes(origin) || (!env.isProduction && isLocal));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 2. Body Parsers
app.use(express.json({ limit: "100kb" }));

// 3. Request Logger (Development friendly)
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (process.env.NODE_ENV !== "test") {
      console.log(`[${req.method}] ${req.originalUrl} - ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// ==========================================
// API Routes
// ==========================================

// 1. Health & Server Status
app.get("/api/health", async (req: Request, res: Response) => {
  try {
    // Quick ping to database to verify connectivity
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({
      status: "ok",
      database: "connected",
      message: "Portfolio API & Database are running smoothly!",
      uptime: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || "development",
    });
  } catch (dbErr) {
    // Connection errors can include the database host, so keep them in the server log.
    console.error("[Health Check Error]:", dbErr);
    res.status(503).json({
      status: "error",
      database: "disconnected",
      message: "Database ping failed.",
    });
  }
});

// 2. Authentication Routes: /api/auth
app.use("/api/auth", authRoutes);

// 3. Projects Routes: /api/projects
app.use("/api/projects", projectRoutes);

// 4. Contact & Inquiries Routes: /api/contact
app.use("/api/contact", messageRoutes);

// 5. Skills Routes: /api/skills
app.use("/api/skills", skillRoutes);

// 6. Editable site texts and links: /api/content
app.use("/api/content", contentRoutes);

// 7. Admin Analytics & Stats: /api/stats
app.use("/api/stats", statsRoutes);

// Root fallback route
app.get("/", (req: Request, res: Response) => {
  res.json({
    name: "Tharusha Portfolio API",
    version: "1.0.0",
    healthCheck: "/api/health",
    documentation: {
      auth: "/api/auth/login",
      projects: "/api/projects",
      contact: "/api/contact",
      skills: "/api/skills",
      stats: "/api/stats/dashboard",
    },
  });
});

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: `Cannot ${req.method} ${req.originalUrl} - Route not found.`,
  });
});

// Global Error Handler
app.use((err: Error & { status?: number }, req: Request, res: Response, next: NextFunction) => {
  // Body-parser errors (malformed JSON, oversized payloads) are the caller's fault.
  if (err.status && err.status >= 400 && err.status < 500) {
    res.status(err.status).json({
      success: false,
      error: err.status === 413 ? "Request body is too large." : "Invalid request body.",
    });
    return;
  }
  console.error("[Unhandled Server Error]:", err);
  res.status(500).json({
    success: false,
    error: "Internal Server Error",
    details: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// ==========================================
// Start Server & Initialize Database
// ==========================================
async function startServer() {
  try {
    app.listen(PORT, () => {
      console.log(`=================================================`);
      console.log(`🚀 Tharusha's Portfolio API running on port ${PORT}`);
      console.log(`📡 URL: http://localhost:${PORT}`);
      console.log(`🩺 Health: http://localhost:${PORT}/api/health`);
      console.log(`🛡️  Admin Dashboard Endpoints active at /api/*`);
      console.log(`=================================================`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
}

startServer();

export default app;
