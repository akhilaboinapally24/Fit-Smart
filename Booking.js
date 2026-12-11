const mongoose = require("mongoose");
const bookingSchema = new mongoose.Schema({
  memberName: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  date: { type: String, required: true },
  timeSlot: { type: String, required: true },
  activity: { type: String, enum: ["Gym", "Yoga", "Cardio", "Strength"], default: "Gym" }
}, { timestamps: true });
module.exports = mongoose.model("Booking", bookingSchema);
