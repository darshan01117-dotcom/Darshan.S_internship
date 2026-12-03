// Day 7 - React.js Fundamentals
// The executable React application is in frontend/src/App.jsx.
// This plain JavaScript file summarizes beginner React concepts without JSX.

function createStudentCounter(initialCount = 0) {
    let count = initialCount;

    return {
        getCount() {
            return count;
        },
        addStudent() {
            count += 1;
        }
    };
}

const studentCounter = createStudentCounter();
studentCounter.addStudent();
studentCounter.addStudent();

console.log("React state example - student count:", studentCounter.getCount());
console.log("React concepts used in frontend/src/App.jsx:");
console.log("- Functional components");
console.log("- useState for form and student data");
console.log("- useEffect for session and image cleanup");
console.log("- Event handlers for forms, search, edit, and delete");
console.log("- Conditional rendering and student lists");
