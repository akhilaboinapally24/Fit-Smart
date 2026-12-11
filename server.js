require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const bookingRoutes = require("./src/routes/bookings");
const workoutRoutes = require("./src/routes/workouts");
const trainerRoutes = require("./src/routes/trainers");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/bookings", bookingRoutes);
app.use("/api/workouts", workoutRoutes);
app.use("/api/trainers", trainerRoutes);

app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "Fit Smart" }));

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/fitsmart")
  .then(() => app.listen(PORT, () => console.log(`Fit Smart running at http://localhost:${PORT}`)))
  .catch(err => { console.error("MongoDB connection failed:", err.message); process.exit(1); });
