const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-all-blacklists", "Remove every blacklist entry.")),
    execute: (interaction) => runConfirmed(interaction, { type: "delblacks" }),
};
