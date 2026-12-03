import User from "../models/User.js";
import {
    COOKIE_MAX_AGE,
    COOKIE_NAME,
    getCookieOptions
} from "../config/auth.js";
import { createAuthToken } from "../services/authService.js";
import { verifyPassword } from "../services/passwordService.js";

function publicUser(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };
}

function setAuthCookie(res, userId) {
    const token = createAuthToken(userId);
    res.cookie(COOKIE_NAME, token, {
        ...getCookieOptions(),
        maxAge: COOKIE_MAX_AGE
    });
}

export async function register(req, res) {
    const { name, email, password } = req.body ?? {};

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        typeof password !== "string" ||
        Buffer.byteLength(password, "utf8") < 8 ||
        Buffer.byteLength(password, "utf8") > 72
    ) {
        return res.status(400).json({
            message: "Provide a name, valid email, and password of 8 to 72 bytes."
        });
    }

    const user = await User.create({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password
    });

    return res.status(201).json({
        message: "Registration successful.",
        user: publicUser(user)
    });
}

export async function login(req, res) {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({ message: "Email and password are required." });
    }

    if (Buffer.byteLength(password, "utf8") > 72) {
        return res.status(401).json({ message: "Invalid email or password." });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    const passwordMatches = user && await verifyPassword(password, user.password);

    if (!passwordMatches) {
        return res.status(401).json({ message: "Invalid email or password." });
    }

    setAuthCookie(res, user.id);
    return res.json({ message: "Login successful.", user: publicUser(user) });
}

export function logout(_req, res) {
    res.clearCookie(COOKIE_NAME, getCookieOptions());
    return res.json({ message: "Logout successful." });
}

export function getCurrentUser(req, res) {
    return res.json({ user: publicUser(req.user) });
}
