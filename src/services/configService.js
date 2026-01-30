const fs = require("fs");
const path = require("path");

const CONFIG_PATH = path.join(__dirname, "../../data/system.config.json");

function loadConfig() {
    if (!fs.existsSync(CONFIG_PATH)) {
        return {};
    }

    try {
        const raw = fs.readFileSync(CONFIG_PATH, "utf-8");
        return JSON.parse(raw);
    } catch (err) {
        throw new Error("Invalid system configuration file");
    }
}

function isConfigured(config) {
    return Boolean(
        config &&
        config.broker &&
        config.web &&
        config.broker.host &&
        config.broker.port &&
        config.web.port
    );
}

function saveConfig(config) {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2));
}

module.exports = {
    loadConfig,
    saveConfig,
    isConfigured
};