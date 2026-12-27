const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-expired-users", "Delete every user whose subscriptions have all expired.")),
    execute: (interaction) => runConfirmed(interaction, { type: "delexpusers" }),
};
