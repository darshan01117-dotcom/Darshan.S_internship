import jwt from "jsonwebtoken";
import { TOKEN_TTL } from "../config/auth.js";

export function createAuthToken(userId) {
    const { JWT_SECRET } = process.env;

    if (!JWT_SECRET || Buffer.byteLength(JWT_SECRET, "utf8") < 32) {
        throw new Error("JWT_SECRET must contain at least 32 bytes.");
    }

    return jwt.sign({ sub: userId }, JWT_SECRET, { expiresIn: TOKEN_TTL });
}
