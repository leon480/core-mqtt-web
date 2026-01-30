const { saveConfig } = require("../services/configService");

module.exports = function (req, res) {
    res.send(`
        <h1>Manual Setup</h1>
        <form method="POST" action="/setup/manual">
            <label>MQTT Host</label><br/>
            <input name="brokerHost" required /><br/><br/>

            <label>MQTT Port</label><br/>
            <input name="brokerPort" type="number" required /><br/><br/>

            <label>Web Port</label><br/>
            <input name="webPort" type="number" value="3000" required /><br/><br/>

            <button type="submit">Save Configuration</button>
        </form>
    `);
};