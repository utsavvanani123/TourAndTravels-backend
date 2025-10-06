  const Booking = require("../models/Booking");
const Package = require("../models/Package");

// User creates a booking (pending by default)
exports.createBooking = async (req, res) => {
  try {
    const { packageId, members, startDate, endDate, travelMode } = req.body;
    if (!packageId) return res.status(400).json({ msg: "packageId required" });
    if (!Array.isArray(members) || members.length === 0) {
      return res.status(400).json({ msg: "members array required" });
    }

    // validate dates and travel mode
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({ msg: "Valid startDate and endDate required" });
    }
    if (end < start) {
      return res.status(400).json({ msg: "endDate must be after startDate" });
    }

    const dayMs = 24 * 60 * 60 * 1000;
    const calcDays = Math.floor((end - start) / dayMs) + 1; // inclusive days
    // enforce backend duration based on package if available, else compute from dates
    const pkg = await Package.findById(packageId);
    if (!pkg) return res.status(404).json({ msg: "Package not found" });
    const pkgDays = Number(pkg.durationDays);
    const days = pkgDays && pkgDays > 0 ? pkgDays : calcDays;
    if (days < 1) {
      return res.status(400).json({ msg: "durationDays must be >= 1" });
    }

    const allowedModes = ["bus", "train", "flight", "car", "other"];
    if (!travelMode || !allowedModes.includes(String(travelMode).toLowerCase())) {
      return res.status(400).json({ msg: "travelMode invalid" });
    }

    const price = Number(pkg.price) || 0;
    const totalAmount = price * members.length;

    const booking = await Booking.create({
      user: req.user._id,
      package: pkg._id,
      status: "pending",
      price, // per person price snapshot
      members,
      totalAmount,
      startDate: start,
      endDate: end,
      durationDays: days,
      travelMode: String(travelMode).toLowerCase(),
    });

    const populated = await booking.populate("package user", "title price username email");
    res.status(201).json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// User gets own bookings
exports.getMyBookings = async (req, res) => {
  try {
    const list = await Booking.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate("package", "title price images")
      .populate("user", "username email");
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Admin: list all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const list = await Booking.find()
      .sort({ createdAt: -1 })
      .populate("package", "title price")
      .populate("user", "username email");
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Admin: update booking status
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // pending | success | failed
    if (!status || !["pending", "success", "failed"].includes(status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const updated = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    )
      .populate("package", "title price")
      .populate("user", "username email");

    if (!updated) return res.status(404).json({ msg: "Booking not found" });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Admin: delete a booking
exports.deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const removed = await Booking.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ msg: "Booking not found" });
    res.json({ msg: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// User: delete own booking
exports.deleteMyBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const removed = await Booking.findOneAndDelete({ _id: id, user: req.user._id });
    if (!removed) return res.status(404).json({ msg: "Booking not found" });
    res.json({ msg: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// User: update members array (recomputes total)
exports.updateMyMembers = async (req, res) => {
  try {
    const { id } = req.params;
    const { members } = req.body;
    if (!Array.isArray(members) || members.length === 0) {
      return res.status(400).json({ msg: "members array required" });
    }
    const booking = await Booking.findOne({ _id: id, user: req.user._id }).populate('package', 'price title');
    if (!booking) return res.status(404).json({ msg: 'Booking not found' });

    booking.members = members;
    const price = Number(booking.price || booking.package?.price) || 0;
    booking.totalAmount = price * members.length;
    await booking.save();

    const populated = await booking.populate("package user", "title price username email");
    res.json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};