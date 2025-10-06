const mongoose = require("mongoose");

const MemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 },
    email: { type: String, required: true, trim: true },
    bloodGroup: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const BookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    package: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
      required: true,
    },
    // per person price snapshot at time of booking
    price: { type: Number, required: true },
    // members detailed info
    members: {
      type: [MemberSchema],
      required: true,
      validate: (v) => Array.isArray(v) && v.length > 0,
    },
    // computed total = price * members.length
    totalAmount: { type: Number, required: true },

    // new fields
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    // duration in days (inclusive)
    durationDays: { type: Number, required: true, min: 1 },
    travelMode: {
      type: String,
      enum: ["bus", "train", "flight", "car", "other"],
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending",
      index: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", BookingSchema);
