const express = require("express");
const multer = require("multer");
const { randomUUID } = require("crypto");
const pinecone = require("../config/pinecone");
const gemini = require("../config/gemini");

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    const isTextFile =
      file.mimetype === "text/plain" ||
      file.originalname.toLowerCase().endsWith(".txt");

    callback(isTextFile ? null : new Error("Only TXT files are allowed"), isTextFile);
  },
});

const EMBEDDING_MODEL = "gemini-embedding-001";
const GENERATION_MODEL = "gemini-2.5-flash";

function splitText(text, chunkSize = 1000, overlap = 200) {
  const chunks = [];

  for (let start = 0; start < text.length; start += chunkSize - overlap) {
    const chunk = text.slice(start, start + chunkSize).trim();
    if (chunk) {
      chunks.push(chunk);
    }
  }

  return chunks;
}

async function generateEmbedding(text) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing from the environment");
  }

  const response = await gemini.models.embedContent({
    model: EMBEDDING_MODEL,
    contents: text,
    config: {
      outputDimensionality: 1536,
    },
  });

  const embedding = response.embeddings?.[0]?.values;
  if (!embedding || embedding.length !== 1536) {
    throw new Error("Gemini returned an invalid embedding");
  }

  return embedding;
}

router.post("/api/documents/upload", upload.single("document"), async (req, res) => {
  try {
    if (!process.env.PINECONE_API_KEY || !process.env.PINECONE_INDEX) {
      throw new Error("Pinecone environment variables are missing");
    }

    if (!req.file) {
      return res.status(400).json({ error: "No TXT document uploaded" });
    }

    const text = req.file.buffer.toString("utf8").trim();
    if (!text) {
      return res.status(400).json({ error: "The uploaded document is empty" });
    }

    const chunks = splitText(text);
    const vectors = [];

    for (let index = 0; index < chunks.length; index += 1) {
      const values = await generateEmbedding(chunks[index]);
      vectors.push({
        id: `${randomUUID()}-${index}`,
        values,
        metadata: {
          text: chunks[index],
          fileName: req.file.originalname,
          chunkIndex: index,
        },
      });
    }

    const index = pinecone.index(process.env.PINECONE_INDEX);
    await index.upsert(vectors);

    return res.status(200).json({
      message: "Document uploaded and stored successfully",
      fileName: req.file.originalname,
      chunkCount: chunks.length,
    });
  } catch (error) {
    console.error("Document upload failed:", error);
    return res.status(500).json({ error: error.message });
  }
});

router.post("/api/documents/ask", async (req, res) => {
  try {
    if (!process.env.PINECONE_API_KEY || !process.env.PINECONE_INDEX) {
      throw new Error("Pinecone environment variables are missing");
    }

    const question = req.body.question?.trim();
    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const questionEmbedding = await generateEmbedding(question);
    const index = pinecone.index(process.env.PINECONE_INDEX);
    const searchResult = await index.query({
      vector: questionEmbedding,
      topK: 3,
      includeMetadata: true,
    });

    const context = (searchResult.matches || [])
      .map((match) => match.metadata?.text)
      .filter(Boolean)
      .join("\n\n");

    if (!context) {
      return res.status(200).json({
        answer: "I could not find relevant content in the uploaded documents.",
      });
    }

    const prompt =
      `Answer the question using only the context below.\n\n` +
      `Context:\n${context}\n\nQuestion:\n${question}`;

    const response = await gemini.models.generateContent({
      model: GENERATION_MODEL,
      contents: prompt,
    });

    return res.status(200).json({
      answer: response.text,
    });
  } catch (error) {
    console.error("Question processing failed:", error);
    return res.status(500).json({ error: error.message });
  }
});

module.exports = router;
