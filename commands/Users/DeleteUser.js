const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("delete-user", "Delete a user.")
        .addStringOption((option) => option.setName("username").setDescription("Username").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "deluser", user: o.getString("username") });
    },
};
