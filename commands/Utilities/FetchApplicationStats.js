const { command, run, success, code } = require("../../utils/helpers");

module.exports = {
    data: command("fetch-application-stats", "Application statistics."),
    execute: (interaction) => run(interaction, { type: "stats" }, (json) => {
            const app = json.appdetails || {};
            return success("Application statistics", [
                { name: "Application", value: code(app.name) },
                { name: "Status", value: code(app.status), inline: true },
                { name: "Version", value: code(app.version || "Not set"), inline: true },
                { name: "Users", value: String(app.numUsers ?? 0), inline: true },
                { name: "Online users", value: String(app.numOnlineUsers ?? 0), inline: true },
                { name: "License keys", value: String(app.numKeys ?? 0), inline: true },
            ]);
        }),
};
