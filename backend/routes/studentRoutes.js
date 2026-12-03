import { randomUUID } from "node:crypto";
import { Router } from "express";
import multer from "multer";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();
const students = [];
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (_req, file, callback) => {
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
            const error = new Error("Only JPEG, PNG, and WebP images are supported.");
            error.code = "INVALID_IMAGE_TYPE";
            return callback(error);
        }
        return callback(null, true);
    }
});

function studentInput(req) {
    const { name, email, age } = req.body ?? {};
    const parsedAge = Number(age);

    if (
        typeof name !== "string" ||
        !name.trim() ||
        name.trim().length > 100 ||
        (email && (
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        )) ||
        !Number.isInteger(parsedAge) ||
        parsedAge < 1 ||
        parsedAge > 120
    ) {
        return null;
    }

    return {
        name: name.trim(),
        email: typeof email === "string" ? email.trim().toLowerCase() : "",
        age: parsedAge,
        role: "student"
    };
}

function uploadedImage(file) {
    return file ? `data:${file.mimetype};base64,${file.buffer.toString("base64")}` : null;
}

router.use(requireAuth);

router.get("/", (_req, res) => {
    res.json(students);
});

router.get("/:id", (req, res) => {
    const student = students.find((item) => item.id === req.params.id);
    if (!student) {
        return res.status(404).json({ message: "Student not found." });
    }
    return res.json(student);
});

router.post("/", upload.single("image"), (req, res) => {
    const input = studentInput(req);
    if (!input) {
        return res.status(400).json({
            message: "Provide a name and a valid age (1 to 120); email must be valid when supplied."
        });
    }

    const student = {
        id: randomUUID(),
        ...input,
        image: uploadedImage(req.file)
    };
    students.push(student);
    return res.status(201).json(student);
});

router.put("/:id", upload.single("image"), (req, res) => {
    const index = students.findIndex((item) => item.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: "Student not found." });
    }

    const input = studentInput(req);
    if (!input) {
        return res.status(400).json({
            message: "Provide a name and a valid age (1 to 120); email must be valid when supplied."
        });
    }

    students[index] = {
        ...students[index],
        ...input,
        image: uploadedImage(req.file) ?? students[index].image
    };
    return res.json(students[index]);
});

router.delete("/:id", (req, res) => {
    const index = students.findIndex((item) => item.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: "Student not found." });
    }

    const [student] = students.splice(index, 1);
    return res.json({ message: "Student deleted successfully.", student });
});

export default router;
