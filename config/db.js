const mongoose = require("mongoose");

module.exports = async (uri) => {
  if (!uri) throw new Error("Missing MongoDB URI");
  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
};
