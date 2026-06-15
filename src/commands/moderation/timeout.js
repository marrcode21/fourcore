const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder
} = require("discord.js");

const ms = require("ms");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("timeout")
    .setDescription(
      "Timeout member"
    )
    .setDefaultMemberPermissions(
      PermissionFlagsBits.ModerateMembers
    )
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription("Member")
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("duration")
        .setDescription(
          "Contoh: 10m, 1h"
        )
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("reason")
        .setDescription("Reason")
    ),

  async execute(interaction) {
    const member =
      interaction.options.getMember(
        "user"
      );

    const duration =
      interaction.options.getString(
        "duration"
      );

    const reason =
      interaction.options.getString(
        "reason"
      ) || "Tidak ada alasan";

    const embed =
      new EmbedBuilder()
        .setColor("Yellow")
        .setTitle(
          "⏳ Kamu Di-timeout"
        )
        .setDescription(
          `Kamu terkena timeout di **${interaction.guild.name}**`
        )
        .addFields(
          {
            name: "⏱️ Duration",
            value: duration
          },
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

    await member.timeout(
      ms(duration),
      reason
    );

    interaction.reply(
      `⏳ ${member.user.tag} timeout ${duration}`
    );
  }
};