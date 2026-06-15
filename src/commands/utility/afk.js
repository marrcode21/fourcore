const {
  SlashCommandBuilder,
  EmbedBuilder
} = require("discord.js");

const AFK =
  require("../../models/AFK");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("afk")
    .setDescription(
      "Set status AFK"
    )
    .addStringOption(option =>
      option
        .setName("reason")
        .setDescription(
          "Alasan AFK"
        )
        .setRequired(false)
    ),

  async execute(interaction) {
    const reason =
      interaction.options.getString(
        "reason"
      ) || "Tidak ada alasan";

    const existing =
      await AFK.findOne({
        guildId:
          interaction.guild.id,
        userId:
          interaction.user.id
      });

    if (existing) {
      return interaction.reply({
        content:
          "❌ Kamu sudah AFK.",
        ephemeral: true
      });
    }

    await AFK.create({
      guildId:
        interaction.guild.id,
      userId:
        interaction.user.id,
      reason
    });

    const embed =
      new EmbedBuilder()
        .setColor("Yellow")
        .setDescription(
          `🌙 ${interaction.user.username} sekarang AFK\n📝 Reason: ${reason}`
        );

    interaction.reply({
      embeds: [embed]
    });
  }
};