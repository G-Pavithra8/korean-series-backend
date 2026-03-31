const mongoose = require("mongoose");

const watchlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  series: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Series",
  },
});

module.exports = mongoose.model("Watchlist", watchlistSchema);