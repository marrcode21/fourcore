const {
    Client,
    GatewayIntentBits,
    Collection,
    Partials
} = require("discord.js");

const express = require("express");
const config = require("./config/config");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildPresences
    ],
    partials: [
        Partials.Channel,
        Partials.Message,
        Partials.User,
        Partials.GuildMember
    ]
});

client.commands = new Collection();

const app = express();

app.get("/", (req, res) => {
    res.send("FourCore Bot is Running!")
});

app.listen(config.port, () => {
    console.log(
        `🌐 Express server running on port ${config.port}`
    );
});

require("./handlers/databaseHandler")();

require("./handlers/eventHandler")(client);
require("./handlers/commandHandler")(client);

client.login(config.token);