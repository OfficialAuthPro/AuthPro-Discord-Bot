const { command, run, success, code } = require("../../utils/helpers");

module.exports = {
    data: command("retrieve-user-variable", "Get a user variable.")
        .addStringOption((option) => option.setName("user").setDescription("Username").setRequired(true))
        .addStringOption((option) => option.setName("name").setDescription("Variable name").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "getvar", user: o.getString("user"), var: o.getString("name") }, (json) => success(json.message, [{ name: "Value", value: code(json.response) }]));
    },
};
