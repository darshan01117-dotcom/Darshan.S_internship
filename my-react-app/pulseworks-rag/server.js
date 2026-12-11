require("dotenv").config();

const express = require("express");
const multer = require("multer");
const documentRoutes = require("./routes/documentRoutes");

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(documentRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError || error.message === "Only TXT files are allowed") {
    return res.status(400).json({ error: error.message });
  }

  return res.status(500).json({ error: "Internal server error" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

module.exports = app;
