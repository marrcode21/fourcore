const mongoose = require("mongoose");

const afkSchema = new mongoose.Schema({
  guildId: {
    type: String,
    required: true
  },

  userId: {
    type: String,
    required: true
  },

  reason: {
    type: String,
    default: "Tidak ada alasan"
  },

  since: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model(
  "AFK",
  afkSchema
);