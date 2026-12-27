const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-all-whitelists", "Remove every allowed IP address.")),
    execute: (interaction) => runConfirmed(interaction, { type: "delallwhites" }),
};
