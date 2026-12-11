const { GoogleGenAI } = require("@google/genai");

const genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "missing-gemini-api-key",
});

module.exports = genAI;
