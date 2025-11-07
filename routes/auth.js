const express = require("express");
const { registerUser, registerProvider, login } = require("../controllers/authController");
const router = express.Router();

router.post("/register/user", registerUser);
router.post("/register/provider", registerProvider);
router.post("/login", login);

module.exports = router;
