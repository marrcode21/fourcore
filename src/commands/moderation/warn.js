const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder
} = require("discord.js");

const Warn =
  require("../../models/Warn");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("warn")
    .setDescription(
      "Warn member"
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
    .addStringOption(option =>
      option
        .setName("reason")
        .setDescription(
          "Reason warn"
        )
        .setRequired(true)
    ),

  async execute(interaction) {
    const member =
      interaction.options.getMember(
        "user"
      );

    const reason =
      interaction.options.getString(
        "reason"
      );

    await Warn.create({
      guildId:
        interaction.guild.id,
      userId:
        member.id,
      moderatorId:
        interaction.user.id,
      reason
    });

    const embed =
      new EmbedBuilder()
        .setColor("Orange")
        .setTitle(
          "⚠️ Kamu Di-warn"
        )
        .setDescription(
          `Kamu mendapatkan warn di **${interaction.guild.name}**`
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
      await member.user.send({
        embeds: [embed]
      });
    } catch {}

    interaction.reply(
      `⚠️ ${member.user.tag} di-warn.\n📝 ${reason}`
    );
  }
};