module.exports = {
  name: "clientReady",
  once: true,

  async execute(client) {
    console.log(
      `✅ Logged in as ${client.user.tag}`
    );

    client.user.setActivity(
      "FourCore Protection",
      {
        type: 3
      }
    );
  }
};