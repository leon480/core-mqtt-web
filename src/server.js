const express = require("express");
const http = require("http");
const socketio = require("socket.io");
const mqttClient = require("./mqtt/client");
const setupRoutes = require("./setup/setupRoutes");
const { loadConfig, isConfigured } = require("./services/configService");

const app = express();
const server = http.createServer(app);
const io = socketio(server);

let systemConfig;

try {
    systemConfig = loadConfig();
} catch (err) {
    console.log("No configuration found, starting setup...");
    systemConfig = null;
}

const setupMode = !isConfigured(systemConfig);

app.use(express.static("src/public")); // Dashboard Frontend
setupRoutes(app);

// MQTT verbinden
mqttClient.connect();

// MQTT Live-Daten an WebSocket weiterleiten
mqttClient.on("temperature", temp => {
    io.emit("temperatureUpdate", temp);
});

// Server starten
const PORT = systemConfig?.web?.port || 3000;
server.listen(PORT, () => console.log(`WEB SERVER RUNNING ON PORT ${PORT}`));