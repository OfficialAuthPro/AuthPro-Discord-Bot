const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("delete-blacklist", "Remove a blacklist entry.")
        .addStringOption((option) => option.setName("data").setDescription("The IP address or hardware ID").setRequired(true))
        .addStringOption((option) => option.setName("blacktype").setDescription("Type").setRequired(true).addChoices({ name: "IP address", value: "ip" }, { name: "Hardware ID", value: "hwid" })),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "delblack", data: o.getString("data"), blacktype: o.getString("blacktype") });
    },
};
