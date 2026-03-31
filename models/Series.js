const mongoose = require("mongoose");

const seriesSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  trailer: String,
  category: String
}, { timestamps: true });

module.exports = mongoose.model("Series", seriesSchema);