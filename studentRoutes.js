import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

const app = express();
const router = express.Router();

const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(express.json());
app.use(cors());

let students = [];

// GET - Get all students
router.get("/", (req, res) => {
    res.json(students);
});

// POST - Add a new student
router.post("/", (req, res) => {
    students.push(req.body);
    res.status(201).json(req.body);
});

// PUT - Update a student
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!students[id]) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students[id] = req.body;

    res.json({
        message: "Student updated successfully",
        student: students[id]
    });
});

// DELETE - Delete a student
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!students[id]) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(id, 1);

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

app.use("/students", router);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});