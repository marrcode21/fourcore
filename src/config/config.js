require("dotenv").config();

module.exports = {
    token: process.env.TOKEN,
    clientId: process.env.CLIENT_ID,
    mongoURI: process.env.MONGO_URI,
    port: process.env.PORT || 3000
};