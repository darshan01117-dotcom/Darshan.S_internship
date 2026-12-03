// Day 1 - JavaScript Fundamentals
// This practice program demonstrates variables, data types, operators,
// conditions, loops, and functions using a simple student result example.

const studentName = "Aarav";
let studentMarks = [78, 85, 72, 90, 88];

function calculateAverage(marks) {
    let total = 0;

    for (let index = 0; index < marks.length; index++) {
        total += marks[index];
    }

    return total / marks.length;
}

function checkEligibility(average) {
    if (average >= 75) {
        return "Eligible";
    }
    return "Not eligible";
}

const averageMarks = calculateAverage(studentMarks);
const eligibility = checkEligibility(averageMarks);

console.log(`Student: ${studentName}`);
console.log(`Average marks: ${averageMarks.toFixed(2)}`);
console.log(`Internship eligibility: ${eligibility}`);
