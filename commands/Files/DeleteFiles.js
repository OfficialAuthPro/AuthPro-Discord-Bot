const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-files", "Delete every file.")),
    execute: (interaction) => runConfirmed(interaction, { type: "delallfiles" }),
};
