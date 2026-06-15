const {
  EmbedBuilder
} = require("discord.js");

const GuildConfig =
  require("../../models/GuildConfig");

module.exports = {
  name: "guildMemberRemove",

  async execute(member) {
    const config =
      await GuildConfig.findOne({
        guildId:
          member.guild.id
      });

    if (
      !config ||
      !config.leaveChannel
    )
      return;

    const channel =
      member.guild.channels.cache.get(
        config.leaveChannel
      );

    if (!channel) return;

    const embed =
      new EmbedBuilder()
        .setColor("Red")
        .setTitle(
          "👋 Goodbye!"
        )
        .setDescription(
          `**${member.user.tag}** meninggalkan server.`
        )
        .setThumbnail(
          member.user.displayAvatarURL()
        )
        .setTimestamp();

    channel.send({
      embeds: [embed]
    });
  }
};