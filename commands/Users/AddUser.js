const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("add-user", "Add a user to the application.")
        .addStringOption((option) => option.setName("user").setDescription("Username").setRequired(true))
        .addStringOption((option) => option.setName("pass").setDescription("Password").setRequired(true))
        .addStringOption((option) => option.setName("sub").setDescription("Subscription level (default: default)"))
        .addNumberOption((option) => option.setName("expires").setDescription("Subscription length in days (default: no expiry)").setMinValue(0.01)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "adduser", user: o.getString("user"), pass: o.getString("pass"), sub: o.getString("sub"), expiry: o.getNumber("expires") });
    },
};
