const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("pause-application", "Pause the application: sign-ins stop and key time is frozen."),
    execute: (interaction) => run(interaction, { type: "pauseapp" }),
};
