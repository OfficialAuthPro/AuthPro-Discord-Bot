const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("ban-user", "Ban a user.")
        .addStringOption((option) => option.setName("user").setDescription("Username").setRequired(true))
        .addStringOption((option) => option.setName("reason").setDescription("Reason for the ban").setMaxLength(200)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "banuser", user: o.getString("user"), reason: o.getString("reason") });
    },
};
