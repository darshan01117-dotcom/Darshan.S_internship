// Day 3 - Asynchronous JavaScript
// This practice program demonstrates Promises, resolve(), reject(),
// setTimeout(), async/await, and try/catch error handling.

function fetchStudent(studentId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const students = {
                1: { id: 1, name: "Aarav", course: "MERN" },
                2: { id: 2, name: "Meera", course: "MERN" }
            };

            if (students[studentId]) {
                resolve(students[studentId]);
            } else {
                reject(new Error("Student was not found."));
            }
        }, 500);
    });
}

async function displayStudent(studentId) {
    try {
        const student = await fetchStudent(studentId);
        console.log("Fetched student:", student);
    } catch (error) {
        console.error("Could not fetch student:", error.message);
    }
}

await displayStudent(1);
await displayStudent(99);
