import assert from "node:assert/strict";
import test from "node:test";
import request from "supertest";
import app from "../Server.js";

test("health endpoint reports readiness", async () => {
  const response = await request(app).get("/health");

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: "ok" });
});

test("CORS allows the deployed Vercel frontend", async () => {
  const response = await request(app)
    .options("/api/students")
    .set("Origin", "https://darshan-s-internship-frontend.vercel.app")
    .set("Access-Control-Request-Method", "GET");

  assert.equal(response.status, 204);
  assert.equal(
    response.headers["access-control-allow-origin"],
    "https://darshan-s-internship-frontend.vercel.app",
  );
});
