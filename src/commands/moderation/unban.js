const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("unban")
    .setDescription(
      "Unban member"
    )
    .setDefaultMemberPermissions(
      PermissionFlagsBits.BanMembers
    )
    .addStringOption(option =>
      option
        .setName("userid")
        .setDescription(
          "User ID"
        )
        .setRequired(true)
    ),

  async execute(interaction) {
    const userId =
      interaction.options.getString(
        "userid"
      );

    try {
      // ambil user
      const user =
        await interaction.client.users.fetch(
          userId
        );

      // kirim DM dulu
      const embed =
        new EmbedBuilder()
          .setColor("Green")
          .setTitle(
            "✅ Kamu Di-unban"
          )
          .setDescription(
            `Kamu telah di-unban dari **${interaction.guild.name}**`
          )
          .addFields({
            name: "👮 Moderator",
            value:
              interaction.user.tag
          })
          .setTimestamp();

      try {
        await user.send({
          embeds: [embed]
        });
      } catch {}

      // unban user
      await interaction.guild.members.unban(
        userId
      );

      interaction.reply(
        `✅ ${user.tag} berhasil di-unban.`
      );
    } catch (err) {
      console.error(err);

      interaction.reply({
        content:
          "❌ User tidak ditemukan di daftar ban atau ID salah.",
        ephemeral: true
      });
    }
  }
};