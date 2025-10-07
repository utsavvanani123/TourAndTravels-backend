const { authMiddleware, adminMiddleware } = require("./authMiddleware");
const upload = require("./multerConfig");

module.exports = {
  authMiddleware,
  adminMiddleware,
  upload,
};