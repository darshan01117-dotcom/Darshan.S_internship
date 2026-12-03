// Day 4 - Node.js Fundamentals
// This practice program demonstrates Node.js modules and the file system.
// It creates a small text file, reads it, and then logs the file contents.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const studentFile = path.join(currentDirectory, "student-info.txt");

const studentInformation = [
    "Student Name: Aarav",
    "Course: MERN Stack",
    "Learning Progress: Day 4"
].join("\n");

fs.writeFileSync(studentFile, studentInformation, "utf8");
const savedInformation = fs.readFileSync(studentFile, "utf8");

console.log("Student information saved to:", studentFile);
console.log(savedInformation);
