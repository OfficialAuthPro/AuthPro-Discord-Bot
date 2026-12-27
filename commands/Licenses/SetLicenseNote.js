const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("set-license-note", "Set the note of a license key.")
        .addStringOption((option) => option.setName("note").setDescription("Note").setRequired(true).setMaxLength(200))
        .addStringOption((option) => option.setName("license").setDescription("License key").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "setnote", key: o.getString("license"), note: o.getString("note") });
    },
};
