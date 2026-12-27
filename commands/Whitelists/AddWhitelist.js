const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("add-whitelist", "Allow an IP address (used when the IP whitelist is on).")
        .addStringOption((option) => option.setName("ip").setDescription("IP address").setRequired(true))
        .addStringOption((option) => option.setName("reason").setDescription("Reason").setMaxLength(200)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "addWhite", ip: o.getString("ip"), reason: o.getString("reason") });
    },
};
