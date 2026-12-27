const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("reset-application-hash", "Remove every allowed program hash."),
    execute: (interaction) => run(interaction, { type: "resethash" }),
};
