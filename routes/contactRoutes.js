const express = require("express");
const router = express.Router();
const { createContact, getContacts, deleteContact } = require("../controllers/contactController");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");

// Public: create a contact message
router.post("/", createContact);

// Admin only: list all contacts
router.get("/", authMiddleware, adminMiddleware, getContacts);

// Admin only: delete a contact by id
router.delete("/:id", authMiddleware, adminMiddleware, deleteContact);

module.exports = router;