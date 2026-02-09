const express = require("express");
const router = express.Router();
const User = require("../models/User");

// TEMP (no auth yet): create an agent user
router.post("/", async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    const agent = await User.create({
      name,
      email,
      mobile,
      password,
      role: "agent",
    });

    res.status(201).json({ message: "Agent created", agent });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
