const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ban")
    .setDescription("Ban member")
    .setDefaultMemberPermissions(
      PermissionFlagsBits.BanMembers
    )
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription("Member")
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("reason")
        .setDescription("Alasan ban")
    ),

  async execute(interaction) {
    const user =
      interaction.options.getUser(
        "user"
      );

    const reason =
      interaction.options.getString(
        "reason"
      ) || "Tidak ada alasan";

    const member =
      interaction.guild.members.cache.get(
        user.id
      );

    if (!member) {
      return interaction.reply({
        content:
          "❌ Member tidak ditemukan.",
        ephemeral: true
      });
    }

    if (!member.bannable) {
      return interaction.reply({
        content:
          "❌ Saya tidak bisa ban member ini.",
        ephemeral: true
      });
    }

    const embed =
      new EmbedBuilder()
        .setColor("Red")
        .setTitle("🔨 Kamu Di-ban")
        .setDescription(
          `Kamu telah di-ban dari **${interaction.guild.name}**`
        )
        .addFields(
          {
            name: "📝 Reason",
            value: reason
          },
          {
            name: "👮 Moderator",
            value:
              interaction.user.tag
          }
        )
        .setTimestamp();

    try {
      await user.send({
        embeds: [embed]
      });
    } catch {}

    await member.ban({
      reason
    });

    interaction.reply(
      `🔨 ${user.tag} berhasil di-ban.`
    );
  }
};