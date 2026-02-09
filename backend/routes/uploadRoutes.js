const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const csv = require("csv-parser");
const { Readable } = require("stream");
const Agent = require("../models/Agent");
const Task = require("../models/Task");

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const allowed = [".csv", ".xlsx", ".xls"];
    if (!allowed.includes(ext)) {
      return cb(new Error("Only csv, xlsx, xls files are allowed"));
    }
    cb(null, true);
  },
});

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const rows = [];

    await new Promise((resolve, reject) => {
      Readable.from(req.file.buffer)
        .pipe(csv())
        .on("data", (data) => rows.push(data))
        .on("end", resolve)
        .on("error", reject);
    });

    // Validate CSV headers
    if (!rows.length || !("FirstName" in rows[0]) || !("Phone" in rows[0]) || !("Notes" in rows[0])) {
      return res.status(400).json({ message: "CSV must have headers: FirstName, Phone, Notes" });
    }

    // Validate each row
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!row.FirstName || !row.Phone || !row.Notes) {
        return res.status(400).json({ message: `Row ${i + 1} is missing required fields.` });
      }
    }

    // Remove duplicate leads (same FirstName and Phone)
    const uniqueRows = [];
    const seen = new Set();
    for (const row of rows) {
      const key = `${row.FirstName.trim().toLowerCase()}_${row.Phone.trim()}`;
      if (!seen.has(key)) {
        uniqueRows.push(row);
        seen.add(key);
      }
    }

    // get all agents
    const agents = await Agent.find();

    if (agents.length !== 5) {
      return res.status(400).json({ message: "Exactly 5 agents required" });
    }

    const tasks = [];

    uniqueRows.forEach((row, index) => {
      const agent = agents[index % agents.length];
      tasks.push({
        agent: agent._id,
        firstName: row.FirstName,
        phone: row.Phone,
        notes: row.Notes,
      });
    });

    await Task.deleteMany({}); // Clear all old tasks before inserting new ones
    // save to DB
    await Task.insertMany(tasks);

    res.json({
      message: "Tasks distributed successfully",
      totalTasks: tasks.length,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
