const { command, run, success } = require("../../utils/helpers");

module.exports = {
    data: command("get-reseller-balance", "Get a reseller's balance.")
        .addStringOption((option) => option.setName("username").setDescription("Reseller's dashboard username").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "getbalance", user: o.getString("username") }, (json) => success(json.message, [{ name: "Balance", value: json.mode === "credit" ? `$${json.balance}` : `${json.balance} keys` }]));
    },
};
