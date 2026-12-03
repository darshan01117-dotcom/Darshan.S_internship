import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { requireRole } from "../middleware/requireRole.js";

const router = Router();

router.get("/profile", requireAuth, (req, res) => {
    res.json({
        message: "You are authenticated.",
        user: {
            id: req.user.id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }
    });
});

router.get("/admin", requireAuth, requireRole("admin"), (_req, res) => {
    res.json({ message: "Admin access granted." });
});

export default router;
