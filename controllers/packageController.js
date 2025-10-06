const Package = require("../models/Package");

exports.createPackage = async (req, res) => {
  try {
    const { title, description, price, location, durationDays } = req.body;
    const images = (req.files || []).map((f) => f.path);
    const pkg = await Package.create({
      title,
      description,
      price,
      location,
      durationDays,
      images,
    });
    res.status(201).json({ pkg, msg: "Package created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
exports.getAllPackages = async (req, res) => {
  try {
    const list = await Package.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getPackage = async (req, res) => {
  try {
    const { id } = req.params;
    const pkg = await Package.findById(id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.json(pkg);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.updatePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, location, durationDays } = req.body;
    const pkg = await Package.findById(id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });

    // If new files uploaded, replace existing paths with the new ones
    if (req.files && req.files.length > 0) {
      pkg.images = req.files.map((f) => f.path);
    }

    // update fields (allow clearing when empty string is sent)
    if (title !== undefined) pkg.title = title;
    if (description !== undefined) pkg.description = description;
    if (price !== undefined) pkg.price = price;
    if (location !== undefined) pkg.location = location;
    if (durationDays !== undefined) pkg.durationDays = durationDays;

    await pkg.save();
    res.json(pkg);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deletePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const pkg = await Package.findByIdAndDelete(id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
