require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const authRoutes = require("./src/routes/authRoutes");
const profileRoutes = require("./src/routes/profileRoutes");
const nfcRoutes = require("./src/routes/nfcRoutes");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
const allowedOrigins = [
  "http://localhost:3000",
  "https://frontend-black-eight-ltgbavxkn3.vercel.app",
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());

// Root & Health Check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Linkly Backend API is running" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "Linkly Backend API" });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/profiles", profileRoutes);
app.use("/api/nfc", nfcRoutes);

const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Linkly backend running on http://localhost:${PORT}`);
  });
}

module.exports = app;
