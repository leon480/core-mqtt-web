const { exec } = require("child_process");
const os = require("os");

function performReboot(simulate = false) {
    const platform = os.platform(); // win32, linux, darwin
    let command;

    switch (platform) {
        case "win32":
            command = "shutdown /r /t 0";
            break;
        case "linux":
            command = "sudo reboot";
            break;
        case "darwin":
            command = "sudo shutdown -r now";
            break;
        default:
            throw new Error("Unsupported platform: " + platform);
    }

    if (simulate) {
        console.log("SIMULATION: Reboot command would be executed:\n", command);
        return command;
    }

    console.log("Executing reboot command for platform:", platform);

    exec(command, (err, stdout, stderr) => {
        if (err) {
            console.error("Reboot failed:", err.message);
            return;
        }
        if (stderr) console.error("Reboot stderr:", stderr);
        if (stdout) console.log("Reboot stdout:", stdout);
    });

    return command;
}

module.exports = { performReboot };