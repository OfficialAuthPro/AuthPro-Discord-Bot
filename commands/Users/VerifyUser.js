const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("verify-user", "Verify a user exists.")
        .addStringOption((option) => option.setName("user").setDescription("Username").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "verifyuser", user: o.getString("user") });
    },
};
