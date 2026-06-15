const mongoose = require("mongoose");
const config = require("../config/config");

module.exports = async () => {
  try {
    await mongoose.connect(
      config.mongoURI
    );

    console.log(
      "✅ MongoDB Connected"
    );
  } catch (err) {
    console.error(
      "❌ MongoDB Error:",
      err
    );
  }
};