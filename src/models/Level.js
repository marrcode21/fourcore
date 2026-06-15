const mongoose = require("mongoose");

const levelSchema =
  new mongoose.Schema({
    guildId: String,
    userId: String,

    xp: {
      type: Number,
      default: 0
    },

    level: {
      type: Number,
      default: 1
    },

    lastMessage: {
      type: Number,
      default: 0
    }
  });

module.exports =
  mongoose.model(
    "Level",
    levelSchema
  );