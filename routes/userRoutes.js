const express = require("express");
const router = express.Router();
const { getUsers, createUser } = require("../controllers/userController");
const { authMiddleware, adminMiddleware, upload } = require("../middleware");

// Admin: list users
router.get("/", authMiddleware, adminMiddleware, getUsers);

// Admin: create user (like signup but by admin)
router.post("/", authMiddleware, adminMiddleware, createUser);

module.exports = router;
