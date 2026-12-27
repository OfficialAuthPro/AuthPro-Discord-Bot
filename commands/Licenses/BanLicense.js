const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("ban-license", "Ban a license key.")
        .addStringOption((option) => option.setName("key").setDescription("License key to ban").setRequired(true))
        .addStringOption((option) => option.setName("reason").setDescription("Reason for the ban").setMaxLength(200)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "ban", key: o.getString("key"), reason: o.getString("reason") });
    },
};
