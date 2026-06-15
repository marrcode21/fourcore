const Level =
  require("../../models/Level");

module.exports = {
  name: "messageCreate",

  async execute(message) {
    if (
      !message.guild ||
      message.author.bot
    )
      return;

    const cooldown =
      10000;

    let data =
      await Level.findOne({
        guildId:
          message.guild.id,
        userId:
          message.author.id
      });

    if (!data) {
      data =
        await Level.create({
          guildId:
            message.guild.id,
          userId:
            message.author.id
        });
    }

    const now = Date.now();

    if (
      now -
        data.lastMessage <
      cooldown
    )
      return;

    const xpGain =
      Math.floor(
        Math.random() * 15
      ) + 10;

    data.xp += xpGain;
    data.lastMessage = now;

    const neededXP =
      data.level * 100;

    if (
      data.xp >= neededXP
    ) {
      data.level += 1;

      message.channel.send(
        `🎉 ${message.author} naik ke level ${data.level}!`
      );
    }

    await data.save();
  }
};