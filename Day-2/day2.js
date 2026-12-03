// Day 2 - Advanced JavaScript Concepts
// This practice program uses arrays, objects, arrow functions, callbacks,
// map(), filter(), and forEach() with realistic student records.

const students = [
    { name: "Aarav", course: "MERN", marks: 82 },
    { name: "Meera", course: "MERN", marks: 68 },
    { name: "Jordan", course: "MERN", marks: 91 },
    { name: "Taylor", course: "Java", marks: 76 }
];

const studentNames = students.map((student) => student.name);
const mernStudents = students.filter((student) => student.course === "MERN");
const highScoringStudents = mernStudents.filter((student) => student.marks >= 75);

console.log("Student names:", studentNames);
console.log("MERN students:");
mernStudents.forEach((student) => {
    console.log(`${student.name} scored ${student.marks}`);
});

function printStudentSummary(student, callback) {
    callback(student);
}

console.log("High-scoring MERN students:");
highScoringStudents.forEach((student) => {
    printStudentSummary(student, (item) => {
        console.log(`${item.name}: ${item.marks}`);
    });
});
