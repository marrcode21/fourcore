const {
  SlashCommandBuilder,
  EmbedBuilder
} = require("discord.js");

const Level =
  require("../../models/Level");

module.exports = {
  data: new SlashCommandBuilder()
    .setName(
      "leaderboard"
    )
    .setDescription(
      "Top leveling server"
    ),

  async execute(interaction) {
    const top =
      await Level.find({
        guildId:
          interaction.guild.id
      })
        .sort({
          level: -1,
          xp: -1
        })
        .limit(10);

    const text =
      top
        .map(
          (user, index) =>
            `**${index + 1}.** <@${user.userId}> • Level ${user.level}`
        )
        .join("\n");

    const embed =
      new EmbedBuilder()
        .setColor("Gold")
        .setTitle(
          "🏆 Leaderboard"
        )
        .setDescription(
          text ||
            "Belum ada data."
        );

    interaction.reply({
      embeds: [embed]
    });
  }
};