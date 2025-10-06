const bcrypt = require("bcryptjs");
const User = require("../models/User");

// GET /api/users - list all users (admin)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({}, "username email role");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// POST /api/users - create a user (admin)
exports.createUser = async (req, res) => {
  try {
    const { username, email, password, role = "user" } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ msg: "username, email and password are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const hashedPass = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hashedPass, role });

    res.status(201).json({ msg: "User created", user: { _id: user._id, username: user.username, email: user.email, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};