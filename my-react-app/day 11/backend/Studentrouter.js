import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import Student from "./Student.js";
import { uploadStudentAvatar } from "./cloudinary.js";

const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

function createRequestError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

export function createStudentRouter({
  StudentModel = Student,
  uploadAvatar = uploadStudentAvatar,
} = {}) {
  const router = express.Router();
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (_req, file, callback) => {
      if (!allowedImageTypes.has(file.mimetype)) {
        return callback(
          createRequestError(400, "Avatar must be a JPEG, PNG, or WebP image."),
        );
      }
      return callback(null, true);
    },
  });

  router.get("/", async (_req, res) => {
    const students = await StudentModel.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  });

  router.post("/", async (req, res) => {
    const { name, email } = req.body ?? {};
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim()
    ) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const student = await StudentModel.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
    });

    return res.status(201).json(student);
  });

  router.post("/:id/avatar", upload.single("avatar"), async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID." });
    }
    if (!req.file) {
      return res.status(400).json({ message: "An avatar image is required." });
    }

    const student = await StudentModel.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found." });
    }

    student.avatarUrl = await uploadAvatar(req.file.buffer);
    await student.save();
    return res.status(200).json(student);
  });

  return router;
}

export default createStudentRouter();
