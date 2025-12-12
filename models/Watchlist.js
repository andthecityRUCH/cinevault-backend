const mongoose = require("mongoose");

const watchlistSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
  movies: [{ type: String }]
});

module.exports = mongoose.model("Watchlist", watchlistSchema);
