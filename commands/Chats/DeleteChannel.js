const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("delete-channel", "Delete a chat channel and its messages.")
        .addStringOption((option) => option.setName("name").setDescription("Channel name").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "delchannel", name: o.getString("name") });
    },
};
