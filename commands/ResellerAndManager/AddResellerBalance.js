const { command, run, success } = require("../../utils/helpers");

module.exports = {
    data: command("add-reseller-balance", "Add to a reseller's balance.")
        .addStringOption((option) => option.setName("username").setDescription("Reseller's dashboard username").setRequired(true))
        .addStringOption((option) => option.setName("amount").setDescription("Whole keys, or dollars such as 12.50 for credit resellers").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "addbalance", user: o.getString("username"), amount: o.getString("amount") }, (json) => success(json.message, [{ name: "New balance", value: json.mode === "credit" ? `$${json.balance}` : `${json.balance} keys` }]));
    },
};
