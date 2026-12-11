import assert from "node:assert/strict";
import express from "express";
import test from "node:test";
import request from "supertest";
import { createAiRouter } from "./aiRouter.js";

function createTestApp(router) {
  const app = express();
  app.use(express.json());
  app.use("/api/ai", router);
  app.use((error, _req, res, _next) => {
    res.status(error.status || 500).json({ message: error.message });
  });
  return app;
}

test("generates text from a valid prompt", async () => {
  let receivedPrompt;
  const generateText = async (prompt) => {
    receivedPrompt = prompt;
    return "Generated answer";
  };
  const app = createTestApp(createAiRouter({ generateText }));

  const response = await request(app)
    .post("/api/ai/generate")
    .send({ prompt: "  Summarize this topic.  " });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { text: "Generated answer" });
  assert.equal(receivedPrompt, "Summarize this topic.");
});

test("rejects empty or oversized prompts", async () => {
  const app = createTestApp(
    createAiRouter({
      generateText: async () => {
        throw new Error("Generator should not be called for invalid prompts.");
      },
    }),
  );

  const emptyResponse = await request(app)
    .post("/api/ai/generate")
    .send({ prompt: "  " });
  const oversizedResponse = await request(app)
    .post("/api/ai/generate")
    .send({ prompt: "a".repeat(4001) });

  assert.equal(emptyResponse.status, 400);
  assert.equal(oversizedResponse.status, 413);
});
