import express from "express";
import { GoogleGenAI } from "@google/genai";

const model = "gemini-3.8-flash";

async function generateWithGemini(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const error = new Error("Gemini is not configured.");
    error.status = 503;
    throw error;
  }

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
  });
  const text = response.text?.trim();
  if (!text) {
    const error = new Error("Gemini returned an empty response.");
    error.status = 502;
    throw error;
  }
  return text;
}

export function createAiRouter({ generateText = generateWithGemini } = {}) {
  const router = express.Router();

  router.post("/generate", async (req, res) => {
    const prompt = req.body?.prompt;
    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({ message: "A non-empty prompt is required." });
    }
    if (prompt.length > 4000) {
      return res.status(413).json({ message: "Prompt must be 4000 characters or fewer." });
    }

    const text = await generateText(prompt.trim());
    return res.status(200).json({ text });
  });

  return router;
}

export default createAiRouter();
