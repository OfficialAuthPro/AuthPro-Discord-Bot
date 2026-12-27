const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-all-logs", "Delete every client log.")),
    execute: (interaction) => runConfirmed(interaction, { type: "dellogs" }),
};
