const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("reset-password", "Set a new password for a user.")
        .addStringOption((option) => option.setName("user").setDescription("Username").setRequired(true))
        .addStringOption((option) => option.setName("pass").setDescription("New password").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "resetpw", user: o.getString("user"), passwd: o.getString("pass") });
    },
};
