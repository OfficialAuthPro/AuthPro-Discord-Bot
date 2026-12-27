const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-all-webhooks", "Delete every webhook.")),
    execute: (interaction) => runConfirmed(interaction, { type: "delallwebhooks" }),
};
