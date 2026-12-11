const router = require("express").Router();
const trainers = [
  { id: 1, name: "Aarav Sharma", specialty: "Strength training", availability: "Mon–Fri" },
  { id: 2, name: "Priya Reddy", specialty: "Yoga and mobility", availability: "Tue–Sat" },
  { id: 3, name: "Rahul Kumar", specialty: "Cardio and endurance", availability: "Mon–Sat" }
];
router.get("/", (_req, res) => res.json(trainers));
module.exports = router;
