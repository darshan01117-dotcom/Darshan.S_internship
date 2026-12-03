// Day 6 - MongoDB and Mongoose
// This file demonstrates a beginner-friendly Mongoose schema and model.
// Set MONGODB_URI in a local .env file before enabling the database connection.

import "dotenv/config";
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, lowercase: true, trim: true },
        age: { type: Number, min: 1, max: 120 }
    },
    { timestamps: true }
);

const Student = mongoose.models.Student || mongoose.model("Student", studentSchema);

const practiceStudent = new Student({
    name: "Aarav",
    email: "aarav@example.com",
    age: 20
});

console.log("Mongoose Student model:", Student.modelName);
console.log("Practice document:", practiceStudent.toObject());

if (process.env.MONGODB_URI) {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB.");
        await mongoose.disconnect();
        console.log("Disconnected from MongoDB.");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
} else {
    console.log("MONGODB_URI is not set. Database connection was not attempted.");
}
