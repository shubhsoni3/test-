const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    bookingid: { type: String, unique: true },
    event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    qty: { type: Number, required: true },
    totalPrice: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
