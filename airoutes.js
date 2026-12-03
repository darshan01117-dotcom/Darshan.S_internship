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
            model: process.env.GEMINI_CHAT_MODEL || "gemini-2.5-flash-lite",
            contents: `Summarize this text in 2 sentences: ${text.trim()}`
        });

        router.post("/chat", requireAuth, async (req, res) => {
            const { message, history } = req.body ?? {};

            if (typeof message !== "string" || !message.trim()) {
                return res.status(400).json({ message: "Please enter a message." });
            }

            if (message.trim().length > 4000) {
                return res.status(400).json({ message: "Messages must be 4000 characters or fewer." });
            }

            if (!ai) {
                return res.status(503).json({ message: "Gemini API is not configured on the backend." });
            }

            const conversation = Array.isArray(history)
                ? history
                    .filter((item) => item && typeof item.content === "string")
                    .slice(-10)
                    .map((item) => ({
                        role: item.role === "assistant" ? "model" : "user",
                        parts: [{ text: item.content.slice(0, 4000) }]
                    }))
                : [];

            try {
                const response = await ai.models.generateContent({
                    model: "gemini-2.5-flash-lite",
                    contents: [
                        ...conversation,
                        { role: "user", parts: [{ text: message.trim() }] }
                    ]
                });
                const reply = response.text?.trim();

                if (!reply) {
                    return res.status(502).json({ message: "Gemini returned an empty response." });
                }

                return res.json({ reply });
            } catch (error) {
                console.error("GEMINI CHAT:", error);
                return res.status(502).json({ message: "The AI service could not respond. Please try again." });
            }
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