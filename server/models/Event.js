const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    organizer: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: Date, required: true },
    description: String,
    capacity: { type: Number, required: true },
    availableSeats: { type: Number, required: true },
    category: String,
  },
  { timestamps: true },
);

eventSchema.index({ date: 1 });
eventSchema.index({ category: 1 });

module.exports = mongoose.model("Event", eventSchema);
