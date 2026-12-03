import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import app from "./app.js";
import { connectToDatabase } from "./config/db.js";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

const port = Number(process.env.PORT) || 5000;

try {
    if (!process.env.JWT_SECRET || Buffer.byteLength(process.env.JWT_SECRET, "utf8") < 32) {
        throw new Error("JWT_SECRET must contain at least 32 bytes.");
    }

    await connectToDatabase();
    app.listen(port, () => {
        console.log(`Backend server running on http://localhost:${port}`);
    });
} catch (error) {
    console.error("Backend startup failed:", error);
    process.exitCode = 1;
}
