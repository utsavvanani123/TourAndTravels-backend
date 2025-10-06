const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/authController");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.get("/dashboard", authMiddleware, adminMiddleware, (req, res) => {
  res.json({ msg: "Welcome to Dashboard", user: req.user });
});

module.exports = router;