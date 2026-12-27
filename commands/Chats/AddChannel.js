const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("add-channel", "Create a chat channel.")
        .addStringOption((option) => option.setName("name").setDescription("Channel name (letters, digits, _ . -)").setRequired(true).setMaxLength(64)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "addchannel", name: o.getString("name") });
    },
};
