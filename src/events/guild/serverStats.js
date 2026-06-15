const GuildConfig =
  require("../../models/GuildConfig");

module.exports = {
  name: "clientReady",
  once: true,

  async execute(client) {
    const updateStats =
      async guild => {
        const config =
          await GuildConfig.findOne({
            guildId:
              guild.id
          });

        if (!config)
          return;

        const members =
          guild.memberCount;

        const bots =
          guild.members.cache.filter(
            m => m.user.bot
          ).size;

        const humans =
          members - bots;

        const boosts =
          guild.premiumSubscriptionCount ||
          0;

        const rename =
          async (
            channelId,
            text
          ) => {
            const channel =
              guild.channels.cache.get(
                channelId
              );

            if (!channel)
              return;

            try {
              await channel.setName(
                text
              );
            } catch {}
          };

        await rename(
          config.memberChannel,
          `👥 Members: ${members}`
        );

        await rename(
          config.humanChannel,
          `🧑 Humans: ${humans}`
        );

        await rename(
          config.botChannel,
          `🤖 Bots: ${bots}`
        );

        await rename(
          config.boostChannel,
          `🚀 Boosts: ${boosts}`
        );
      };

    setInterval(() => {
      client.guilds.cache.forEach(
        guild =>
          updateStats(guild)
      );
    }, 30000);
  }
};