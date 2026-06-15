const AFK =
  require("../../models/AFK");

module.exports = {
  name: "messageCreate",

  async execute(message) {
    if (message.author.bot)
      return;

    if (!message.guild)
      return;

    // REMOVE AFK
    const afkData =
      await AFK.findOne({
        guildId:
          message.guild.id,
        userId:
          message.author.id
      });

    if (afkData) {
      await AFK.deleteOne({
        _id: afkData._id
      });

      message.reply(
        "👋 Welcome back! Status AFK kamu dihapus."
      );
    }

    // MENTION AFK
    const mentionedUser =
      message.mentions.users.first();

    if (!mentionedUser)
      return;

    const mentionedAFK =
      await AFK.findOne({
        guildId:
          message.guild.id,
        userId:
          mentionedUser.id
      });

    if (!mentionedAFK)
      return;

    const timeAgo =
      Math.floor(
        (Date.now() -
          mentionedAFK.since) /
          1000 /
          60
      );

    message.reply(
      `⚠️ ${mentionedUser.username} sedang AFK\n📝 Reason: ${mentionedAFK.reason}\n⏱️ Sejak: ${timeAgo} menit lalu`
    );
  }
};