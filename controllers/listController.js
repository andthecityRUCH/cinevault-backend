const Watchlist = require("../models/Watchlist");

exports.getList = async (req, res) => {
  const wl = await Watchlist.findOne({ user: req.user._id });
  res.json({ movies: wl?.movies || [] });
};

exports.add = async (req, res) => {
  const { movieId } = req.body;

  const wl = await Watchlist.findOneAndUpdate(
    { user: req.user._id },
    { $addToSet: { movies: movieId } },
    { upsert: true, new: true }
  );

  res.json(wl);
};

exports.remove = async (req, res) => {
  const { movieId } = req.body;

  const wl = await Watchlist.findOneAndUpdate(
    { user: req.user._id },
    { $pull: { movies: movieId } },
    { new: true }
  );

  res.json(wl);
};
