const express = require("express");
const router = express.Router();
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");
const {
  createBooking,
  getMyBookings,
  deleteMyBooking,
  updateMyMembers,
  getAllBookings,
  updateStatus,
  deleteBooking,
} = require("../controllers/bookingController");

// User endpoints
router.post("/", authMiddleware, createBooking);
router.get("/my", authMiddleware, getMyBookings);
router.delete("/my/:id", authMiddleware, deleteMyBooking);
router.patch("/my/:id/members", authMiddleware, updateMyMembers);

// Admin endpoints
router.get("/", authMiddleware, adminMiddleware, getAllBookings);
router.put("/:id/status", authMiddleware, adminMiddleware, updateStatus);
router.delete("/:id", authMiddleware, adminMiddleware, deleteBooking);

module.exports = router;