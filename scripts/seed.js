require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");

(async () => {
  await connectDB(process.env.MONGO_URI);

  const email = "demo@cinevault.test";
  const exists = await User.findOne({ email });
  if (exists) {
    console.log("Demo user already exists.");
    process.exit(0);
  }

  const hash = await bcrypt.hash("demo123", 10);

  await User.create({
    name: "Demo User",
    email,
    passwordHash: hash
  });

  console.log("Demo user created: demo@cinevault.test / demo123");
  process.exit(0);
})();
