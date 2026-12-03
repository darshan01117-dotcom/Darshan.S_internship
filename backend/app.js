import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import aiRoutes from "../airoutes.js";
import authRoutes from "./routes/authRoutes.js";
import protectedRoutes from "./routes/protectedRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();

app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true
}));
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many AI requests. Please wait a minute and try again." }
});

app.use("/api/ai/chat", aiLimiter);

app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api", protectedRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/ai", aiRoutes);

app.use((error, _req, res, _next) => {
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON request body." });
    }

    if (error.code === 11000) {
        return res.status(409).json({ message: "An account with that email already exists." });
    }

    if (error.name === "MulterError") {
        const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
        const message = error.code === "LIMIT_FILE_SIZE"
            ? "Image must be 5 MB or smaller."
            : "The uploaded image could not be processed.";
        return res.status(status).json({ message });
    }

    if (error.code === "INVALID_IMAGE_TYPE") {
        return res.status(400).json({ message: error.message });
    }

    if (error.name === "ValidationError") {
        return res.status(400).json({ message: "User data is invalid." });
    }

    console.error("Request failed:", error);
    return res.status(500).json({ message: "An unexpected server error occurred." });
});

export default app;
