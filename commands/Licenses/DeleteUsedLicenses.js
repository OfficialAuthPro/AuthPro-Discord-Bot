const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-used-licenses", "Delete every license key that has been used.")),
    execute: (interaction) => runConfirmed(interaction, { type: "delused" }),
};
