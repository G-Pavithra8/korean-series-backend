const Watchlist = require("../models/Watchlist");

// ✅ ADD
exports.addToWatchlist = async (req, res) => {
  try {
    const exists = await Watchlist.findOne({
      user: req.user.id,
      series: req.body.seriesId,
    });

    if (exists) {
      return res.status(400).json({ message: "Already added" });
    }

    const newItem = await Watchlist.create({
      user: req.user.id,
      series: req.body.seriesId,
    });

    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ GET
exports.getWatchlist = async (req, res) => {
  try {
    const list = await Watchlist.find({ user: req.user.id })
      .populate("series");

    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ DELETE
exports.removeFromWatchlist = async (req, res) => {
  try {
    await Watchlist.findOneAndDelete({
      user: req.user.id,
      series: req.params.id,
    });

    res.json({ message: "Removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};