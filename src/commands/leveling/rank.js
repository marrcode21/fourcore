const {
  SlashCommandBuilder,
  EmbedBuilder
} = require("discord.js");

const Level =
  require("../../models/Level");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("rank")
    .setDescription(
      "Lihat rank user"
    )
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription(
          "Member"
        )
    ),

  async execute(interaction) {
    const user =
      interaction.options.getUser(
        "user"
      ) || interaction.user;

    const data =
      await Level.findOne({
        guildId:
          interaction.guild.id,
        userId: user.id
      });

    if (!data) {
      return interaction.reply({
        content:
          "❌ Belum ada data leveling.",
        ephemeral: true
      });
    }

    const embed =
      new EmbedBuilder()
        .setColor("Blue")
        .setTitle(
          `🏆 Rank ${user.username}`
        )
        .addFields(
          {
            name: "Level",
            value:
              data.level.toString(),
            inline: true
          },
          {
            name: "XP",
            value:
              data.xp.toString(),
            inline: true
          }
        );

    interaction.reply({
      embeds: [embed]
    });
  }
};