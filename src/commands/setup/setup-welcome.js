const {
  SlashCommandBuilder,
  PermissionFlagsBits
} = require("discord.js");

const GuildConfig =
  require("../../models/GuildConfig");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("setup-welcome")
    .setDescription(
      "Setup welcome channel"
    )
    .setDefaultMemberPermissions(
      PermissionFlagsBits.Administrator
    )
    .addChannelOption(option =>
      option
        .setName("channel")
        .setDescription(
          "Channel welcome"
        )
        .setRequired(true)
    ),

  async execute(interaction) {
    const channel =
      interaction.options.getChannel(
        "channel"
      );

    await GuildConfig.findOneAndUpdate(
      {
        guildId:
          interaction.guild.id
      },
      {
        welcomeChannel:
          channel.id
      },
      {
        upsert: true
      }
    );

    interaction.reply({
      content:
        `✅ Welcome channel diset ke ${channel}`,
      ephemeral: true
    });
  }
};