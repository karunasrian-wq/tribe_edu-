
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import connectDB, { mongoUri } from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import courseRoutes from "./routes/course.routes.js";
import lessonRoutes from "./routes/lesson.routes.js";
import quizRoutes from "./routes/quiz.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import systemRoutes from "./routes/system.routes.js";
import studyMaterialRoutes from "./routes/StudyMaterial.routes.js";
import adminRoutes from "./routes/admin.routes.js";

import {
  notFound,
  errorHandler
} from "./middleware/error.middleware.js";

const app = express();

// Vercel and reverse proxies forward client IPs via X-Forwarded-For.
app.set("trust proxy", 1);

const developmentOrigins = [
  "http://localhost:5173",
  "http://localhost:5174"
];
const configuredOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((value) => value.trim().replace(/\/+$/, ""))
  .filter(Boolean);
const allowedOrigins = new Set([
  ...configuredOrigins,
  ...(process.env.NODE_ENV === "production" ? [] : developmentOrigins)
].filter(Boolean));

app.use(helmet());

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    const error = new Error("Not allowed by CORS");
    error.statusCode = 403;
    return callback(error);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "1mb" }));

app.use(morgan("dev"));

app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.get("/", (_req, res) => {
  res.json({
    name: "EDU TRIBE API",
    status: "running",
    tagline: "One Platform. Unlimited Learning."
  });
});

// Ensure MongoDB is connected lazily for serverless deployments.
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    return next();
  } catch (error) {
    console.error("Database connection error:", error.message);
    // The health check must still answer so it can report the outage.
    if (req.path === "/system/health") return next();
    return res.status(503).json({
      message: mongoUri()
        ? "Database is temporarily unavailable. Please try again shortly."
        : "Database is not configured on the server yet (MONGO_URI missing)."
    });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/system", systemRoutes);
app.use("/api/study-materials", studyMaterialRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
