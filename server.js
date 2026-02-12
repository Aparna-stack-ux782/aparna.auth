const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// API Routes FIRST (before static files)
const authRoutes = require("./auth-system/routes/auth");
app.use("/api/auth", authRoutes);

// Then static files
app.use(express.static(path.join(__dirname, "public")));

// Catch all - serve index.html for SPA routing
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n✅ Server running: http://localhost:${PORT}\n`);
});
