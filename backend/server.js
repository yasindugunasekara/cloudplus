require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "CloudPulse API is running",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`CloudPulse API running on port ${PORT}`);
});