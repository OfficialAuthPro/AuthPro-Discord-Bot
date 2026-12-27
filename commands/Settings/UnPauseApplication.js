const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("unpause-application", "Unpause the application."),
    execute: (interaction) => run(interaction, { type: "unpauseapp" }),
};
