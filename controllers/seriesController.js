const Series = require("../models/Series");

// Add series (Admin)
exports.addSeries = async (req, res) => {
  try {
    const series = new Series(req.body);
    await series.save();
    res.json(series);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Get all series
exports.getSeries = async (req, res) => {
  const data = await Series.find();
  res.json(data);
};

// Get one
exports.getOne = async (req, res) => {
  const data = await Series.findById(req.params.id);
  res.json(data);
};

// Update
exports.updateSeries = async (req, res) => {
  const updated = await Series.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

// Delete
exports.deleteSeries = async (req, res) => {
  await Series.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};