const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("delete-variable", "Delete an application variable.")
        .addStringOption((option) => option.setName("name").setDescription("Variable name").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "delvar", name: o.getString("name") });
    },
};
