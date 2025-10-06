require("dotenv").config({ path: `.env.${process.env.NODE_ENV || 'development'}` });
const cors = require("cors");
const express = require("express");
const connectDB = require("./config/db");
const { authRoutes, packageRoutes, contactRoutes, userRoutes, bookingRoutes, searchRoutes } = require("./routes");
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5000;
connectDB();

app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:3000", // frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());
app.use(
  '/uploads',
  express.static(path.join(__dirname, process.env.UPLOAD_DIR || 'uploads'))
);
app.use("/api/auth", authRoutes);

// API routes
app.use('/api/packages', packageRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/search', searchRoutes);

app.listen(PORT, () => console.log("🚀 Server running on http://localhost:5000"));
