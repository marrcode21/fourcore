const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kick")
    .setDescription("Kick member")
    .setDefaultMemberPermissions(
      PermissionFlagsBits.KickMembers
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
        .setDescription("Alasan kick")
    ),

  async execute(interaction) {
    const member =
      interaction.options.getMember(
        "user"
      );

    const reason =
      interaction.options.getString(
        "reason"
      ) || "Tidak ada alasan";

    if (!member.kickable) {
      return interaction.reply({
        content:
          "❌ Saya tidak bisa kick member ini.",
        ephemeral: true
      });
    }

    const embed =
      new EmbedBuilder()
        .setColor("Orange")
        .setTitle("👢 Kamu Di-kick")
        .setDescription(
          `Kamu telah di-kick dari **${interaction.guild.name}**`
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
      await member.send({
        embeds: [embed]
      });
    } catch {}

    await member.kick(reason);

    interaction.reply(
      `👢 ${member.user.tag} berhasil di-kick.`
    );
  }
};