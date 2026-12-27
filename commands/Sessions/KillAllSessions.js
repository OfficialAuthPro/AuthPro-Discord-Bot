const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("kill-all-sessions", "End every client session."),
    execute: (interaction) => run(interaction, { type: "killall" }),
};
