const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("add-blacklist", "Blacklist an IP address and/or hardware ID.")
        .addStringOption((option) => option.setName("ip").setDescription("IP address"))
        .addStringOption((option) => option.setName("hwid").setDescription("Hardware ID"))
        .addStringOption((option) => option.setName("reason").setDescription("Reason").setMaxLength(200)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "black", ip: o.getString("ip"), hwid: o.getString("hwid"), reason: o.getString("reason") });
    },
};
