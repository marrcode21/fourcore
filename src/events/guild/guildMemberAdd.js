const {
  EmbedBuilder
} = require("discord.js");

const GuildConfig =
  require("../../models/GuildConfig");

module.exports = {
  name: "guildMemberAdd",

  async execute(member) {
    const config =
      await GuildConfig.findOne({
        guildId:
          member.guild.id
      });

    if (!config) return;

    // AUTOROLE
    if (config.autoRole) {
      const role =
        member.guild.roles.cache.get(
          config.autoRole
        );

      if (role) {
        member.roles
          .add(role)
          .catch(() => {});
      }
    }

    // WELCOME
    if (config.welcomeChannel) {
      const channel =
        member.guild.channels.cache.get(
          config.welcomeChannel
        );

      if (!channel) return;

      const embed =
        new EmbedBuilder()
          .setColor("Green")
          .setTitle(
            "🎉 Welcome!"
          )
          .setDescription(
            `Selamat datang ${member} di **${member.guild.name}**`
          )
          .setThumbnail(
            member.user.displayAvatarURL()
          )
          .setTimestamp();

      channel.send({
        embeds: [embed]
      });
    }
  }
};