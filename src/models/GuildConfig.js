const mongoose = require("mongoose");

const guildConfigSchema =
  new mongoose.Schema({
    guildId: {
      type: String,
      required: true,
      unique: true
    },

    welcomeChannel: String,
    leaveChannel: String,
    autoRole: String,

    statsCategory: String,
    memberChannel: String,
    humanChannel: String,
    botChannel: String,
    boostChannel: String
  });

module.exports = mongoose.model(
  "GuildConfig",
  guildConfigSchema
);