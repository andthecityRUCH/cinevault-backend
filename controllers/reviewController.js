const Review = require("../models/Review");

exports.getByMovie = async (req, res) => {
  const movieId = req.params.id;

  const reviews = await Review.find({ movieId })
    .sort({ createdAt: -1 })
    .populate("user", "name email");

  res.json(reviews);
};

exports.create = async (req, res) => {
  const movieId = req.params.id;
  const { rating, title, body } = req.body;

  const review = await Review.create({
    movieId,
    user: req.user._id,
    userName: req.user.name,
    rating,
    title,
    body
  });

  res.json(review);
};

exports.update = async (req, res) => {
  const { id } = req.params;

  const review = await Review.findById(id);
  if (!review) return res.status(404).json({ message: "Review not found" });

  if (!review.user.equals(req.user._id))
    return res.status(403).json({ message: "Not allowed" });

  const { rating, title, body } = req.body;

  review.rating = rating ?? review.rating;
  review.title = title ?? review.title;
  review.body = body ?? review.body;

  await review.save();

  res.json(review);
};

exports.remove = async (req, res) => {
  const { id } = req.params;

  const review = await Review.findById(id);
  if (!review) return res.status(404).json({ message: "Not found" });

  if (!review.user.equals(req.user._id))
    return res.status(403).json({ message: "Not allowed" });

  await review.deleteOne();

  res.json({ ok: true });
};
