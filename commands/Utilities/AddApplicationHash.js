const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("add-application-hash", "Add an allowed program hash (SHA-256).")
        .addStringOption((option) => option.setName("hash").setDescription("SHA-256 of your program").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "addhash", hash: o.getString("hash") });
    },
};
