const router = require("express").Router();
const Booking = require("../models/Booking");

router.get("/", async (_req, res) => {
  try { res.json(await Booking.find().sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ message: "Could not load bookings" }); }
});
router.post("/", async (req, res) => {
  try {
    const { memberName, email, date, timeSlot, activity } = req.body;
    if (!memberName || !email || !date || !timeSlot) return res.status(400).json({ message: "Please complete all required fields." });
    const booking = await Booking.create({ memberName, email, date, timeSlot, activity });
    res.status(201).json(booking);
  } catch (e) { res.status(400).json({ message: e.message }); }
});
router.delete("/:id", async (req, res) => {
  try {
    const item = await Booking.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking cancelled" });
  } catch (e) { res.status(400).json({ message: "Invalid booking ID" }); }
});
module.exports = router;
