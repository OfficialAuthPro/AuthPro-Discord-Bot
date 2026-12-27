const { command, run, success, code } = require("../../utils/helpers");

module.exports = {
    data: command("retrieve-variable", "Get an application variable.")
        .addStringOption((option) => option.setName("name").setDescription("Variable name").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "retrvvar", name: o.getString("name") }, (json) => success(json.message, [{ name: "Value", value: code(json.response) }]));
    },
};
