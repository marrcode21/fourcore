const {
  SlashCommandBuilder,
  PermissionFlagsBits
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("clear")
    .setDescription(
      "Hapus pesan"
    )
    .setDefaultMemberPermissions(
      PermissionFlagsBits.ManageMessages
    )
    .addIntegerOption(option =>
      option
        .setName("amount")
        .setDescription(
          "Jumlah pesan"
        )
        .setRequired(true)
    ),

  async execute(interaction) {
    const amount =
      interaction.options.getInteger(
        "amount"
      );

    await interaction.channel.bulkDelete(
      amount,
      true
    );

    interaction.reply({
      content:
        `🗑️ ${amount} pesan dihapus.`,
      ephemeral: true
    });
  }
};