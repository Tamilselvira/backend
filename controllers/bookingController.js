// controllers/bookingController.js
const Booking = require("../models/Booking");

// Create a booking
exports.createBooking = async (req, res) => {
  try {
    const { name, type, district, phone } = req.body;
    const booking = new Booking({ name, type, district, phone });
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all bookings
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
