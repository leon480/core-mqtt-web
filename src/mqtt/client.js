const mqtt = require("mqtt");
const EventEmitter = require("events");
const config = require("../../config/config");

class MqttService extends EventEmitter {
    constructor() {
        super();
        this.client = null;
    }

    connect() {
        this.client = mqtt.connect(`mqtt://${config.broker.host}:${config.broker.port}`, {
            clientId: config.broker.clientId || "core-mqtt-web",
        });

        this.client.on("connect", () => {
            console.log("MQTT CONNECTED");
            this.client.subscribe("tempctrl/temperature", err => {
                if (err) console.error("SUBSCRIBE ERROR:", err);
            });
        });

        this.client.on("message", (topic, message) => {
            const payload = message.toString();
            if (topic === "tempctrl/temperature") {
                this.emit("temperature", payload);
            }
        });

        this.client.on("error", (err) => {
            console.error("MQTT ERROR:", err.message);
        });
    }
}

module.exports = new MqttService();