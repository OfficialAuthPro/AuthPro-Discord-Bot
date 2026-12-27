const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-unused-licenses", "Delete every license key that has never been used.")),
    execute: (interaction) => runConfirmed(interaction, { type: "delunused" }),
};
