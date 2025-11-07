const express = require("express");
const router = express.Router();
const Provider = require("../models/Provider");

// GET all providers
router.get("/", async (req, res) => {
  try {
    const providers = await Provider.find();
    res.json(providers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new provider (optional, for admin)
router.post("/", async (req, res) => {
  const { name, description, image } = req.body;
  const provider = new Provider({ name, description, image });

  try {
    const savedProvider = await provider.save();
    res.status(201).json(savedProvider);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
