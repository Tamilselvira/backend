// models/Booking.js
const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  name: { type: String, required: true },       // Provider name
  type: { type: String, required: true },       // Service type
  district: { type: String, required: true },   // District
  phone: { type: String, required: true },      // Contact number
  bookedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", BookingSchema);
