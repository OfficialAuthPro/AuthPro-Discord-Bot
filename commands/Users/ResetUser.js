const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("reset-user", "Reset a user's (or license key's) hardware IDs.")
        .addStringOption((option) => option.setName("username").setDescription("Username or license key").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "resetuser", user: o.getString("username") });
    },
};
