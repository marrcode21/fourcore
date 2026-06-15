const {
  SlashCommandBuilder,
  PermissionFlagsBits
} = require("discord.js");

const GuildConfig =
  require("../../models/GuildConfig");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("setup-leave")
    .setDescription(
      "Setup leave channel"
    )
    .setDefaultMemberPermissions(
      PermissionFlagsBits.Administrator
    )
    .addChannelOption(option =>
      option
        .setName("channel")
        .setDescription(
          "Channel goodbye"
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
        leaveChannel:
          channel.id
      },
      {
        upsert: true
      }
    );

    interaction.reply({
      content:
        `✅ Leave channel diset ke ${channel}`,
      ephemeral: true
    });
  }
};