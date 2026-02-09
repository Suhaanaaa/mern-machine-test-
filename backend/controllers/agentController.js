const Agent = require('../models/Agent');
const bcrypt = require('bcryptjs');

exports.addAgent = async (req, res) => {
  const { name, email, mobile, password } = req.body;

  try {
    let agent = await Agent.findOne({ email });
    if (agent) return res.status(400).json({ message: 'Agent already exists' });

    const agentCount = await Agent.countDocuments();
    if (agentCount >= 5) {
      return res.status(400).json({ message: 'Maximum 5 agents allowed' });
    }

    agent = new Agent({ name, email, mobile, password });

    const salt = await bcrypt.genSalt(10);
    agent.password = await bcrypt.hash(password, salt);

    await agent.save();
    res.status(201).json({ message: 'Agent added successfully', agent: { id: agent._id, name: agent.name, email: agent.email, mobile: agent.mobile } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
