const User = require("../models/User");
const Provider = require("../models/Provider");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register User
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    user = new User({ name, email, password: hashedPassword });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Register Provider
exports.registerProvider = async (req, res) => {
  try {
    const { name, serviceType, location, email, password, phone } = req.body;
    let provider = await Provider.findOne({ email });
    if (provider) return res.status(400).json({ msg: "Provider already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    provider = new Provider({ name, serviceType, location, email, password: hashedPassword, phone });
    await provider.save();

    const token = jwt.sign({ id: provider._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, provider });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Login (User/Provider)
exports.login = async (req, res) => {
  try {
    const { email, password, type } = req.body;
    const Model = type === "provider" ? Provider : User;

    const user = await Model.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
