const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("edit-variable", "Edit an application variable.")
        .addStringOption((option) => option.setName("name").setDescription("Variable name").setRequired(true))
        .addStringOption((option) => option.setName("value").setDescription("New variable data").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "editvar", varid: o.getString("name"), data: o.getString("value") });
    },
};
