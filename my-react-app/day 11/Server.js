import "./backend/loadEnv.js";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import studentRouter from "./backend/Studentrouter.js";
import aiRouter from "./backend/aiRouter.js";

const app = express();
const allowedOrigins = new Set(
  (
    process.env.FRONTEND_ORIGINS ||
    "http://localhost:5173,http://127.0.0.1:5173,https://darshan-s-internship-frontend.vercel.app"
  )
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
  }),
);
app.use(express.json({ limit: "10kb" }));

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/students", studentRouter);
app.use(
  "/api/ai",
  rateLimit({
    windowMs: 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
  }),
  aiRouter,
);

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, _req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const status =
    error.status ||
    (error.code === 11000
      ? 409
      : error.code === "LIMIT_FILE_SIZE"
        ? 413
        : error.name === "ValidationError" || error.name === "CastError"
          ? 400
          : 500);

  if (status >= 500) {
    console.error("Request failed:", error.name);
  }

  return res
    .status(status)
    .json({ message: status >= 500 ? "The request could not be completed." : error.message });
});

export default app;
