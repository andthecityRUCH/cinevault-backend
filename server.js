require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const movieRoutes = require("./routes/movies");
const reviewRoutes = require("./routes/reviews");
const listRoutes = require("./routes/list");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Start server after connecting DB
(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    console.log("MongoDB connected");

    app.use("/api/auth", authRoutes);
    app.use("/api/movies", movieRoutes);
    app.use("/api", reviewRoutes);
    app.use("/api/list", listRoutes);

    app.get("/", (req, res) => res.json({ ok: true, time: Date.now() }));

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Database connection error:", err);
  }
})();
