const express = require("express");
const { searchPackages } = require("../controllers/searchController");

const router = express.Router();

router.get("/packages", searchPackages);

module.exports = router;
