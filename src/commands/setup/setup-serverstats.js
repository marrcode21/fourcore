const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  PermissionsBitField,
  ChannelType
} = require("discord.js");

const GuildConfig =
  require("../../models/GuildConfig");

module.exports = {
  data: new SlashCommandBuilder()
    .setName(
      "setup-serverstats"
    )
    .setDescription(
      "Setup server stats"
    )
    .setDefaultMemberPermissions(
      PermissionFlagsBits.Administrator
    ),

  async execute(interaction) {
    await interaction.deferReply({
      ephemeral: true
    });

    const guild =
      interaction.guild;

    const everyoneRole =
      guild.roles.everyone;

    // CATEGORY
    const category =
      await guild.channels.create({
        name:
          "📊 SERVER STATS",
        type:
          ChannelType.GuildCategory,
        permissionOverwrites:
          [
            {
              id:
                everyoneRole.id,
              deny: [
                PermissionsBitField.Flags.Connect,
                PermissionsBitField.Flags.SendMessages,
                PermissionsBitField.Flags.Speak
              ]
            }
          ]
      });

    const channelOptions = {
      type:
        ChannelType.GuildVoice,
      parent:
        category.id,
      permissionOverwrites:
        [
          {
            id:
              everyoneRole.id,
            deny: [
              PermissionsBitField.Flags.Connect,
              PermissionsBitField.Flags.Speak
            ]
          }
        ]
    };

    const memberChannel =
      await guild.channels.create({
        name:
          "👥 Members: 0",
        ...channelOptions
      });

    const humanChannel =
      await guild.channels.create({
        name:
          "🧑 Humans: 0",
        ...channelOptions
      });

    const botChannel =
      await guild.channels.create({
        name:
          "🤖 Bots: 0",
        ...channelOptions
      });

    const boostChannel =
      await guild.channels.create({
        name:
          "🚀 Boosts: 0",
        ...channelOptions
      });

    await GuildConfig.findOneAndUpdate(
      {
        guildId:
          guild.id
      },
      {
        statsCategory:
          category.id,
        memberChannel:
          memberChannel.id,
        humanChannel:
          humanChannel.id,
        botChannel:
          botChannel.id,
        boostChannel:
          boostChannel.id
      },
      {
        upsert: true
      }
    );

    interaction.editReply(
      "✅ Server stats berhasil dibuat & dikunci otomatis."
    );
  }
};