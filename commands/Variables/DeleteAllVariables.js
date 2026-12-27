const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-all-variables", "Delete every application variable.")),
    execute: (interaction) => runConfirmed(interaction, { type: "delallvars" }),
};
