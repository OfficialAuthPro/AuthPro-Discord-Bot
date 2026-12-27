const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("delete-license", "Delete a license key.")
        .addStringOption((option) => option.setName("license").setDescription("License key to delete").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "del", key: o.getString("license") });
    },
};
