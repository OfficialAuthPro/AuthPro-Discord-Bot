const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("unban-user", "Unban a user.")
        .addStringOption((option) => option.setName("username").setDescription("Username").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "unbanuser", user: o.getString("username") });
    },
};
