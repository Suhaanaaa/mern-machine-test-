const express = require('express');
const router = express.Router();
const { addAgent } = require('../controllers/agentController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const Agent = require('../models/Agent');

router.get("/", async (req, res) => {
  const agents = await Agent.find().select("name email mobile role");
  res.json({ count: agents.length, agents });
});

router.post('/', authMiddleware, adminMiddleware, addAgent);

module.exports = router;
