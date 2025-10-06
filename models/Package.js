const mongoose = require("mongoose");

const PackageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  location: { type: String },
  durationDays: { type: Number },
  images: [String], // paths to uploaded images
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Package", PackageSchema);
