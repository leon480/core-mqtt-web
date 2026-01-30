module.exports = function (app) {
    app.get("/", (req, res) => {
        res.send("<h1>Core MQTT Web Interface</h1>");
    });
};