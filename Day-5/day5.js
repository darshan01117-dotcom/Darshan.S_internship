// Day 5 - Express.js and REST APIs
// Beginner-friendly in-memory student CRUD practice API.
// The existing backend implementation is preserved in the backend folder.

import express from "express";
import { randomUUID } from "node:crypto";

const app = express();
const port = Number(process.env.DAY5_PORT) || 3001;
const students = [];

app.use(express.json());

app.get("/students", (_request, response) => {
    response.json(students);
});

app.get("/students/:id", (request, response) => {
    const student = students.find((item) => item.id === request.params.id);
    if (!student) {
        return response.status(404).json({ message: "Student not found." });
    }
    return response.json(student);
});

app.post("/students", (request, response) => {
    const { name, age } = request.body ?? {};
    if (typeof name !== "string" || !name.trim()) {
        return response.status(400).json({ message: "A student name is required." });
    }

    const student = { id: randomUUID(), name: name.trim(), age: Number(age) };
    students.push(student);
    return response.status(201).json(student);
});

app.put("/students/:id", (request, response) => {
    const index = students.findIndex((item) => item.id === request.params.id);
    if (index === -1) {
        return response.status(404).json({ message: "Student not found." });
    }

    students[index] = {
        ...students[index],
        name: String(request.body?.name ?? students[index].name).trim(),
        age: Number(request.body?.age ?? students[index].age)
    };
    return response.json(students[index]);
});

app.delete("/students/:id", (request, response) => {
    const index = students.findIndex((item) => item.id === request.params.id);
    if (index === -1) {
        return response.status(404).json({ message: "Student not found." });
    }

    const deletedStudent = students.splice(index, 1)[0];
    return response.json({ message: "Student deleted.", student: deletedStudent });
});

app.listen(port, () => {
    console.log(`Day 5 student API running at http://localhost:${port}/students`);
});
