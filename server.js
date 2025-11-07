// ✅ Imports
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // ✅ Load .env file

const app = express();

// ✅ Middleware
app.use(express.json());

// ✅ Allow requests from React app (localhost:3000)
app.use(cors({ origin: "http://localhost:3000" }));

// ✅ MongoDB connection
const mongoURI = process.env.MONGO_URI;
mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

// ✅ Routes
const bookingRoutes = require("./routes/bookingRoutes");
app.use("/api/bookings", bookingRoutes);

// ✅ (Optional) — Temporary test route to confirm API works
// You can remove this once your MongoDB route returns real data
app.get("/api/bookings/test", (req, res) => {
  const bookings = [
    { name: "John Doe", type: "Hotel", district: "NYC", phone: "1234567890" },
    { name: "Jane Smith", type: "Villa", district: "LA", phone: "9876543210" },
  ];
  res.json(bookings);
});

// ✅ Root route
app.get("/", (req, res) => res.send("🚀 Backend is running successfully"));

// ✅ Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🌍 Server running on port ${PORT}`));
