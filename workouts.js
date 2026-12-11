const router = require("express").Router();
const Workout = require("../models/Workout");

router.get("/", async (req, res) => {
  try {
    const filter = req.query.memberName ? { memberName: new RegExp(req.query.memberName, "i") } : {};
    res.json(await Workout.find(filter).sort({ createdAt: -1 }));
  } catch (e) { res.status(500).json({ message: "Could not load workouts" }); }
});
router.post("/", async (req, res) => {
  try {
    const { memberName, exercise, durationMinutes, calories, notes } = req.body;
    if (!memberName || !exercise || !durationMinutes) return res.status(400).json({ message: "Name, exercise and duration are required." });
    res.status(201).json(await Workout.create({ memberName, exercise, durationMinutes, calories, notes }));
  } catch (e) { res.status(400).json({ message: e.message }); }
});
module.exports = router;
