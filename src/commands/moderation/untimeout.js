const {
  SlashCommandBuilder,
  PermissionFlagsBits
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("untimeout")
    .setDescription(
      "Hapus timeout member"
    )
    .setDefaultMemberPermissions(
      PermissionFlagsBits.ModerateMembers
    )
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription(
          "Member"
        )
        .setRequired(true)
    ),

  async execute(interaction) {
    const member =
      interaction.options.getMember(
        "user"
      );

    if (!member) {
      return interaction.reply({
        content:
          "❌ Member tidak ditemukan.",
        ephemeral: true
      });
    }

    try {

      try {
  await member.send({
    embeds: [
      {
        color: 5763719,
        title:
          "✅ Timeout Dicabut",
        description:
          `Timeout kamu di **${interaction.guild.name}** telah dihapus.`,
        timestamp: new Date()
      }
    ]
  });
} catch {}

      await member.timeout(null);

      interaction.reply(
        `✅ Timeout ${member.user.tag} berhasil dihapus.`
      );
    } catch (err) {
      console.error(err);

      interaction.reply({
        content:
          "❌ Gagal menghapus timeout.",
        ephemeral: true
      });
    }
  }
};