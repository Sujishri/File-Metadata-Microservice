// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

// Use multer memory storage so files are not saved to disk
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

/**
 * POST /api/fileanalyse
 * Field name must be "upfile"
 * Response JSON: { name, type, size }
 */
app.post("/api/fileanalyse", upload.single("upfile"), (req, res) => {
  // multer puts file info on req.file
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const fileInfo = {
    name: req.file.originalname,
    type: req.file.mimetype,
    size: req.file.size,
  };

  res.json(fileInfo);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`File Metadata Microservice listening on port ${PORT}`);
});
