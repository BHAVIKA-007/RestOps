const Table = require("../models/Table");

// CREATE table
exports.createTable = async (req, res) => {
  try {
    const { number, capacity } = req.body;

    const exists = await Table.findOne({ number });
    if (exists)
      return res.status(400).json({ message: "Table number already exists" });

    const table = await Table.create({ number, capacity });

    res.status(201).json({ message: "Table created", table });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// GET all tables
exports.getTables = async (req, res) => {
  const tables = await Table.find();
  res.json(tables);
};


// GET single table
exports.getTable = async (req, res) => {
  const table = await Table.findById(req.params.id);
  if (!table) return res.status(404).json({ message: "Table not found" });

  res.json(table);
};


// UPDATE table status OR capacity
exports.updateTable = async (req, res) => {
  try {
    const table = await Table.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!table) return res.status(404).json({ message: "Table not found" });

    res.json({ message: "Table updated", table });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// DELETE table
exports.deleteTable = async (req, res) => {
  try {
    const table = await Table.findByIdAndDelete(req.params.id);
    if (!table) return res.status(404).json({ message: "Table not found" });

    res.json({ message: "Table deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
