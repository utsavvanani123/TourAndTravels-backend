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
    const paramsFromBody = (req.body && req.body.filter) || {};
    const filters = { ...(req.query || {}), ...paramsFromBody };
    const filter = {};

    if (filters.title) {
      filter.title = { $regex: filters.title, $options: "i" };
    }

    const priceRange = {};
    if (filters.minPrice !== undefined) {
      const minPrice = Number(filters.minPrice);
      if (!Number.isNaN(minPrice)) {
        priceRange.$gte = minPrice;
      }
    }
    if (filters.maxPrice !== undefined) {
      const maxPrice = Number(filters.maxPrice);
      if (!Number.isNaN(maxPrice)) {
        priceRange.$lte = maxPrice;
      }
    }
    if (Object.keys(priceRange).length > 0) {
      filter.price = priceRange;
    }

    if (filters.durationDays !== undefined) {
      const durationDays = Number(filters.durationDays);
      if (!Number.isNaN(durationDays)) {
        filter.durationDays = durationDays;
      }
    }

    const packages = await Package.find(filter).sort({ createdAt: -1 });
    res.status(200).json(packages);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAllPackagestitle = async (req, res) => {
  try {
    const packages = await Package.find().sort({ title: 1 }).select("title");
    const titles = packages.map((pkg) => pkg.title).filter(Boolean);
    res.status(200).json(titles);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getPackage = async (req, res) => {
  try {
    const { id } = req.params;
    const pkg = await Package.findById(id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.status(200).json(pkg);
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
    res.status(200).json(pkg);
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
    res.status(200).json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
