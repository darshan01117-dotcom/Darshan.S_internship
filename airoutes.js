import express from "express";
import ai from "./gemini.js";
import { requireAuth } from "./backend/middleware/requireAuth.js";

const router = express.Router();

router.get("/health", (_req, res) => {
    res.send("AI routes working successfully");
});

router.post("/summarize", requireAuth, async (req, res) => {
    const { text } = req.body ?? {};

    if (typeof text !== "string" || !text.trim()) {
        return res.status(400).json({ message: "Text to summarize is required." });
    }

    if (!ai) {
        return res.status(503).json({ message: "Gemini API is not configured." });
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: `Summarize this text in 2 sentences: ${text.trim()}`
        });

        return res.json({
            summary: response.text
        });
    } catch (error) {
        console.error("GEMINI API:", error);
        return res.status(502).json({ message: "AI summarization failed." });
    }
});

export default router;