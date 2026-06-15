const {
  SlashCommandBuilder,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("poll")
    .setDescription(
      "Buat poll"
    )
    .addStringOption(option =>
      option
        .setName("question")
        .setDescription(
          "Pertanyaan poll"
        )
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("option1")
        .setDescription(
          "Opsi 1"
        )
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("option2")
        .setDescription(
          "Opsi 2"
        )
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("option3")
        .setDescription(
          "Opsi 3"
        )
        .setRequired(false)
    )
    .addStringOption(option =>
      option
        .setName("option4")
        .setDescription(
          "Opsi 4"
        )
        .setRequired(false)
    ),

  async execute(interaction) {
    const question =
      interaction.options.getString(
        "question"
      );

    const options = [
      interaction.options.getString(
        "option1"
      ),
      interaction.options.getString(
        "option2"
      ),
      interaction.options.getString(
        "option3"
      ),
      interaction.options.getString(
        "option4"
      )
    ].filter(Boolean);

    const emojis = [
      "1️⃣",
      "2️⃣",
      "3️⃣",
      "4️⃣"
    ];

    const description =
      options
        .map(
          (opt, i) =>
            `${emojis[i]} ${opt}`
        )
        .join("\n");

    const embed =
      new EmbedBuilder()
        .setColor("Blue")
        .setTitle(
          "📊 Poll"
        )
        .setDescription(
          `**${question}**\n\n${description}`
        )
        .setFooter({
          text:
            `Poll by ${interaction.user.tag}`
        });

    const msg =
      await interaction.channel.send({
        embeds: [embed]
      });

    for (
      let i = 0;
      i < options.length;
      i++
    ) {
      await msg.react(
        emojis[i]
      );
    }

    interaction.reply({
      content:
        "✅ Poll berhasil dibuat.",
      ephemeral: true
    });
  }
};