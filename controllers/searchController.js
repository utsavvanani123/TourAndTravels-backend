const Package = require("../models/Package");

exports.searchPackages = async (req, res) => {
  try {
    const query = (req.query.q || "").trim();

    if (!query) {
      return res.status(400).json({ message: "Query parameter 'q' is required" });
    }

    const regex = new RegExp(query, "i");
    const filter = {
      $or: [
        { title: regex },
        { description: regex },
        { location: regex },
      ],
    };

    const results = await Package.find(filter).sort({ createdAt: -1 });
    res.json({ results, total: results.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};