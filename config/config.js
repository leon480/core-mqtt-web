// config/config.js
const fs = require("fs");
const path = require("path");

const CONFIG_FILE = path.join(__dirname, "config.json");

let config = {
    broker: {
        host: "localhost",
        port: 1883,
        clientId: "core-mqtt-web"
    },
    web: {
        port: 3000
    }
};

// Lade existierende Konfiguration, falls vorhanden
if (fs.existsSync(CONFIG_FILE)) {
    const raw = fs.readFileSync(CONFIG_FILE);
    config = JSON.parse(raw);
}

module.exports = config;