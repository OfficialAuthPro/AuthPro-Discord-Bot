const { command, runConfirmed, confirmOption } = require("../../utils/helpers");

module.exports = {
    data: confirmOption(command("delete-all-users", "Delete every user.")),
    execute: (interaction) => runConfirmed(interaction, { type: "delallusers" }),
};
