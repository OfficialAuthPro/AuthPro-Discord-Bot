const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("add-variable", "Add an application variable.")
        .addStringOption((option) => option.setName("name").setDescription("Variable name").setRequired(true))
        .addStringOption((option) => option.setName("value").setDescription("Variable data").setRequired(true))
        .addBooleanOption((option) => option.setName("authed").setDescription("Require client authentication (default: false)")),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "addvar", name: o.getString("name"), data: o.getString("value"), authed: o.getBoolean("authed") ? 1 : 0 });
    },
};
