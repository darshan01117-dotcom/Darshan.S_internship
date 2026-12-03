// Day 8 - MERN Integration and File Upload
// This practice script describes the existing frontend/backend integration.
// It also demonstrates the Axios-style fetch flow used by the React application.

const apiBaseUrl = process.env.VITE_API_URL || "http://localhost:5000/api";

async function checkBackend() {
    try {
        const response = await fetch(`${apiBaseUrl}/health`);
        if (!response.ok) {
            throw new Error(`Backend returned status ${response.status}.`);
        }

        const result = await response.json();
        console.log("Backend health:", result);
    } catch (error) {
        console.log("Backend is not currently reachable:", error.message);
        console.log("Start the backend with: npm run dev:backend");
    }
}

console.log("Existing MERN integration includes:");
console.log("- React Axios requests with credentials");
console.log("- Express authentication and protected student routes");
console.log("- MongoDB user storage");
console.log("- Multer multipart image uploads");
console.log("- Environment-based Gemini configuration");
console.log("- Optional Cloudinary variables in backend/.env.example");

await checkBackend();
