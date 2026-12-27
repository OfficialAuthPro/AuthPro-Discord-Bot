const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("assign-user-variable", "Set a user variable.")
        .addStringOption((option) => option.setName("name").setDescription("Variable name").setRequired(true))
        .addStringOption((option) => option.setName("data").setDescription("Variable data").setRequired(true))
        .addStringOption((option) => option.setName("user").setDescription("Username").setRequired(true))
        .addBooleanOption((option) => option.setName("readonly").setDescription("Clients can't change it (default: false)")),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "setvar", user: o.getString("user"), var: o.getString("name"), data: o.getString("data"), readOnly: o.getBoolean("readonly") ? 1 : 0 });
    },
};
