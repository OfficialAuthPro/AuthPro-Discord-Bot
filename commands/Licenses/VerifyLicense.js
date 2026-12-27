const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("verify-license", "Verify a license key exists.")
        .addStringOption((option) => option.setName("license").setDescription("License key to verify").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "verify", key: o.getString("license") });
    },
};
