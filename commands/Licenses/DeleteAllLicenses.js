const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-all-licenses", "Delete every license key.")),
    execute: (interaction) => runConfirmed(interaction, { type: "delalllicenses" }),
};
