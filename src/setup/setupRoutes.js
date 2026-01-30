const manualSetup = require("./manualSetup");
const express = require("express");
const { saveConfig } = require("../services/configService");
const os = require("os");
const { exec } = require("child_process");

module.exports = function (app) {
    app.use(express.urlencoded({ extended: true }));

    // ---- Schritt 1: Setup Startseite ----
    app.get("/", (req, res) => {
        res.send(`
            <h1>System Setup</h1>
            <p>This system is not configured yet.</p>
            <form method="POST" action="/setup/mode">
                <button name="mode" value="auto">Automatic Setup</button>
                <button name="mode" value="manual">Manual Setup</button>
            </form>
        `);
    });

    // ---- Schritt 2: Auswahl Setup-Modus ----
    app.post("/setup/mode", (req, res) => {
        const mode = req.body.mode;

        const config = {
            setup: { mode }
        };

        saveConfig(config);

        if (mode === "manual") {
            return res.redirect("/setup/manual");
        }

        res.send(`
            <h2>Setup mode selected</h2>
            <p>Selected mode: ${mode}</p>
            <p>Continue with the next setup step.</p>
        `);
    });

    // ---- Schritt 3: Manuelles Setup Formular ----
    app.get("/setup/manual", (req, res) => {
        manualSetup(req, res);
    });

    app.post("/setup/manual", (req, res) => {
        const config = {
            broker: {
                host: req.body.brokerHost,
                port: Number(req.body.brokerPort)
            },
            web: {
                port: Number(req.body.webPort)
            },
            setup: {
                mode: "manual"
            }
        };

        saveConfig(config);

        // Nach Speicherung → Reboot-Seite anzeigen
        res.redirect("/setup/reboot");
    });

    // ---- Schritt 4: Reboot Seite ----
    app.get("/setup/reboot", (req, res) => {
        res.send(`
            <h1>System Reboot</h1>
            <p>The system needs to restart to apply the configuration.</p>
            <form method="POST" action="/setup/reboot/auto">
                <button type="submit">Automatic Reboot (Simulation)</button>
            </form>
            <form method="GET" action="/setup/reboot/manual">
                <button type="submit">Manual Restart</button>
            </form>
        `);
    });

    // ---- Schritt 4a: Automatic Reboot (Simulation) ----
    app.post("/setup/reboot/auto", (req, res) => {
        const platform = os.platform();
        let cmd;

        switch (platform) {
            case "linux":
                cmd = "sudo reboot";
                break;
            case "win32":
                cmd = "shutdown /r /t 0";
                break;
            case "darwin":
                cmd = "sudo shutdown -r now";
                break;
            default:
                return res.send(`<p>Unsupported OS for automatic reboot</p>`);
        }

        // ----- Simulation -----
        console.log("SIMULATION: Would execute command:", cmd);
        res.send(`
            <h2>Automatic Reboot Simulation</h2>
            <p>Detected platform: ${platform}</p>
            <p>SIMULATION: Reboot command would be executed:</p>
            <pre>${cmd}</pre>
            <p>The system will not actually reboot in this test.</p>
        `);
        return;
    });

    // ---- Schritt 4b: Manual Restart Hinweis ----
    app.get("/setup/reboot/manual", (req, res) => {
        res.send(`
            <p>Please manually restart your system to apply configuration changes.</p>
            <p>After reboot, the system will start in Operational Mode.</p>
        `);
    });

    app.get("/setup/reboot", (req, res) => {
        res.send(`
            <h1>System Reboot</h1>
            <form method="POST" action="/setup/reboot">
                <button name="action" value="simulate">Simulate Reboot</button>
                <button name="action" value="execute">Execute Reboot</button>
            </form>
        `);
    });

    app.post("/setup/reboot", (req, res) => {
        const action = req.body.action;
        let result;

        if (action === "simulate") {
            result = performReboot(true);
            res.send(`<p>Simulation executed. Command: ${result}</p>`);
        } else if (action === "execute") {
            result = performReboot(false);
            res.send(`<p>Reboot command executed. Check system.</p>`);
        } else {
            res.send(`<p>Unknown action.</p>`);
        }
    });
};