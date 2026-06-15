const {
  SlashCommandBuilder,
  PermissionFlagsBits
} = require("discord.js");

const Warn =
  require("../../models/Warn");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("unwarn")
    .setDescription(
      "Hapus warn"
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
    )
    .addIntegerOption(option =>
      option
        .setName("number")
        .setDescription(
          "Nomor warn"
        )
        .setRequired(true)
    ),

  async execute(interaction) {
    const member =
      interaction.options.getMember(
        "user"
      );

    const number =
      interaction.options.getInteger(
        "number"
      );

    const warns =
      await Warn.find({
        guildId:
          interaction.guild.id,
        userId: member.id
      });

    if (
      number < 1 ||
      number > warns.length
    ) {
      return interaction.reply({
        content:
          "❌ Nomor warn tidak valid.",
        ephemeral: true
      });
    }

    await Warn.findByIdAndDelete(
      warns[number - 1]._id
    );

    interaction.reply(
      `✅ Warn #${number} ${member.user.tag} dihapus.`
    );
  }
};