const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("unban-license", "Unban a license key.")
        .addStringOption((option) => option.setName("key").setDescription("License key to unban").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "unban", key: o.getString("key") });
    },
};
