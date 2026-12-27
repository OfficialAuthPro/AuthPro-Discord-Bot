const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("delete-whitelist", "Remove an allowed IP address.")
        .addStringOption((option) => option.setName("ip").setDescription("IP address").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "delWhite", ip: o.getString("ip") });
    },
};
