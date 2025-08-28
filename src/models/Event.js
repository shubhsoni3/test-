const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    eventId: { type: String, unique: true },
    title: { type: String, required: true },
    description: String,
    city: String,
    tags: [String],
    date: Date,
    totalSeats: Number,
    availableSeats: Number,
    price: Number,
    status: {
      type: String,
      enum: ["DRAFT", "PUBLISHED", "CANCELLED"],
      default: "DRAFT",
    },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { Timestamp: true }
);

module.exports = mongoose.model("Event", eventSchema);
