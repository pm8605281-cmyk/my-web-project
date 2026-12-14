// ============================================
// Load Environment Variables First
// ============================================
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// ============================================
// Routes
// ============================================
const userRoutes = require("./routes/userRoutes");
const staffRoutes = require("./routes/staffRoutes");
const stockRoutes = require("./routes/stockRoutes");
const distributionRoutes = require("./routes/distributionRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const noticeRoutes = require("./routes/noticeRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const complaintRoutes = require("./routes/complaintRoutes");

// ============================================
// Create Express App
// ============================================
const app = express();

// ============================================
// Middleware
// ============================================
app.use(cors());
app.use(express.json());

// ============================================
// API Routes
// ============================================
app.use("/api/users", userRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/stocks", stockRoutes);
app.use("/api/distributions", distributionRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/notice", noticeRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/complaints", complaintRoutes);

// ============================================
// Test Route
// ============================================
app.get("/", (req, res) => {
  res.json({
    message: "Smart E-Ration Hub Backend Server Running",
  });
});

// ============================================
// MongoDB Connection
// ============================================
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:");
    console.error(error.message);

    process.exit(1);
  }
};

// ============================================
// Start Server
// ============================================
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log("====================================");
    console.log("🚀 Smart E-Ration Hub Server Started");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("====================================");
  });
};

startServer();