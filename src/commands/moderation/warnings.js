const {
  SlashCommandBuilder,
  EmbedBuilder
} = require("discord.js");

const Warn =
  require("../../models/Warn");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("warnings")
    .setDescription(
      "Lihat warning member"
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

    const warns =
      await Warn.find({
        guildId:
          interaction.guild.id,
        userId: member.id
      });

    if (!warns.length) {
      return interaction.reply({
        content:
          "✅ Member tidak punya warn.",
        ephemeral: true
      });
    }

    const description =
      warns
        .map(
          (warn, index) =>
            `**${index + 1}.** ${warn.reason}`
        )
        .join("\n");

    const embed =
      new EmbedBuilder()
        .setColor("Yellow")
        .setTitle(
          `Warnings ${member.user.tag}`
        )
        .setDescription(
          description
        );

    interaction.reply({
      embeds: [embed]
    });
  }
};