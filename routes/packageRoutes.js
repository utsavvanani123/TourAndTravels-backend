const express = require("express");
const router = express.Router();
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");
const {
  getAllPackages,
  getPackage,
  createPackage,
  updatePackage,
  deletePackage,
} = require("../controllers/packageController");
const upload = require("../middleware/multerConfig");

// Public routes
router.get("/", getAllPackages);
router.get("/:id", getPackage);

// Admin routes (must be logged in + admin role)
router.post("/add", authMiddleware, adminMiddleware, upload.array("images", 6), createPackage);
router.put("/:id", authMiddleware, adminMiddleware, upload.array("images", 6), updatePackage);
router.delete("/:id", authMiddleware, adminMiddleware, deletePackage);

module.exports = router;
