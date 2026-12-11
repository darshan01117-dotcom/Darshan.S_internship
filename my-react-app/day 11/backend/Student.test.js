import assert from "node:assert/strict";
import express from "express";
import test from "node:test";
import request from "supertest";
import { createStudentRouter } from "./Studentrouter.js";

function createTestApp(router) {
  const app = express();
  app.use(express.json());
  app.use("/api/students", router);
  app.use((error, _req, res, _next) => {
    res.status(error.status || 500).json({ message: error.message });
  });
  return app;
}

test("lists students from the model", async () => {
  const students = [{ id: "student-1", name: "Ada", email: "ada@example.com" }];
  const StudentModel = {
    find: () => ({ sort: async () => students }),
  };
  const app = createTestApp(createStudentRouter({ StudentModel }));

  const response = await request(app).get("/api/students");

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, students);
});

test("creates a student with normalized input", async () => {
  let createdStudent;
  const StudentModel = {
    create: async (student) => {
      createdStudent = { id: "student-1", ...student };
      return createdStudent;
    },
  };
  const app = createTestApp(createStudentRouter({ StudentModel }));

  const response = await request(app)
    .post("/api/students")
    .send({ name: " Ada ", email: " ADA@example.com " });

  assert.equal(response.status, 201);
  assert.deepEqual(createdStudent, {
    id: "student-1",
    name: "Ada",
    email: "ada@example.com",
  });
});

test("rejects a student without a name or email", async () => {
  const app = createTestApp(createStudentRouter());

  const response = await request(app).post("/api/students").send({ name: "Ada" });

  assert.equal(response.status, 400);
  assert.deepEqual(response.body, { message: "Name and email are required" });
});

test("uploads an avatar and saves its URL on the student", async () => {
  const student = {
    id: "507f1f77bcf86cd799439011",
    avatarUrl: "",
    save: async () => student,
  };
  const StudentModel = { findById: async () => student };
  let uploadedBuffer;
  const uploadAvatar = async (buffer) => {
    uploadedBuffer = buffer;
    return "https://images.example/avatar.png";
  };
  const app = createTestApp(createStudentRouter({ StudentModel, uploadAvatar }));

  const response = await request(app)
    .post(`/api/students/${student.id}/avatar`)
    .attach("avatar", Buffer.from("image"), {
      filename: "avatar.png",
      contentType: "image/png",
    });

  assert.equal(response.status, 200);
  assert.equal(student.avatarUrl, "https://images.example/avatar.png");
  assert.deepEqual(uploadedBuffer, Buffer.from("image"));
});
