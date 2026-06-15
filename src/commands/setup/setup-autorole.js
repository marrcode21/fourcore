const {
  SlashCommandBuilder,
  PermissionFlagsBits
} = require("discord.js");

const GuildConfig =
  require("../../models/GuildConfig");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("setup-autorole")
    .setDescription(
      "Setup autorole"
    )
    .setDefaultMemberPermissions(
      PermissionFlagsBits.Administrator
    )
    .addRoleOption(option =>
      option
        .setName("role")
        .setDescription(
          "Role otomatis"
        )
        .setRequired(true)
    ),

  async execute(interaction) {
    const role =
      interaction.options.getRole(
        "role"
      );

    await GuildConfig.findOneAndUpdate(
      {
        guildId:
          interaction.guild.id
      },
      {
        autoRole: role.id
      },
      {
        upsert: true
      }
    );

    interaction.reply({
      content:
        `✅ Autorole diset ke ${role}`,
      ephemeral: true
    });
  }
};