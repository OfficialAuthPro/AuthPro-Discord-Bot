const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("extend-user", "Extend a user's subscription.")
        .addStringOption((option) => option.setName("username").setDescription("Username").setRequired(true))
        .addNumberOption((option) => option.setName("expiry").setDescription("Days to add").setRequired(true).setMinValue(0.01))
        .addStringOption((option) => option.setName("subname").setDescription("Subscription level (default: the user's current one)")),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "extend", user: o.getString("username"), expiry: o.getNumber("expiry"), sub: o.getString("subname") });
    },
};
