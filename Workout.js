const mongoose = require("mongoose");
const workoutSchema = new mongoose.Schema({
  memberName: { type: String, required: true, trim: true },
  exercise: { type: String, required: true, trim: true },
  durationMinutes: { type: Number, required: true, min: 1 },
  calories: { type: Number, default: 0, min: 0 },
  notes: { type: String, default: "" }
}, { timestamps: true });
module.exports = mongoose.model("Workout", workoutSchema);
