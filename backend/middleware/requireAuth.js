import jwt from "jsonwebtoken";
import { COOKIE_NAME } from "../config/auth.js";
import User from "../models/User.js";

export async function requireAuth(req, res, next) {
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
        return res.status(401).json({ message: "Authentication required." });
    }

    const { JWT_SECRET } = process.env;
    if (!JWT_SECRET || Buffer.byteLength(JWT_SECRET, "utf8") < 32) {
        return next(new Error("JWT_SECRET must contain at least 32 bytes."));
    }

    try {
        const payload = jwt.verify(token, JWT_SECRET);
        if (typeof payload !== "object" || typeof payload.sub !== "string") {
            return res.status(401).json({ message: "Invalid or expired session." });
        }

        const user = await User.findById(payload.sub).select("name email role");
        if (!user) {
            return res.status(401).json({ message: "Invalid or expired session." });
        }

        req.user = user;
        return next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ message: "Invalid or expired session." });
        }
        return next(error);
    }
}
