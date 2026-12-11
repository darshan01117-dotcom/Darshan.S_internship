import mongoose from "mongoose";
import app from "./Server.js";

const port = Number(process.env.PORT || 5000);

async function startServer() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI is required.");
  }

  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
  const server = app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });

  const shutdown = () => {
    server.close(async (error) => {
      if (error) {
        console.error("HTTP server shutdown failed:", error.name);
        process.exitCode = 1;
      }

      try {
        await mongoose.disconnect();
      } catch (disconnectError) {
        console.error("MongoDB shutdown failed:", disconnectError.name);
        process.exitCode = 1;
      }
    });
  };

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}

startServer().catch((error) => {
  console.error(
    "Backend startup failed. Check MongoDB availability and MONGODB_URI.",
    error.name,
  );
  process.exitCode = 1;
});
