const db = require("../../utils/database");
const { command, scope, code, success, failure, reply } = require("../../utils/helpers");

module.exports = {
    data: command("set-license-mask", "Sets the license mask used by /add-license.")
        .addStringOption((option) => option.setName("mask").setDescription("Each * becomes a random character, e.g. ******-******-******").setRequired(true).setMaxLength(64)),
    async execute(interaction) {
        const mask = interaction.options.getString("mask");
        if (!/^[\x21-\x7e]{1,64}$/.test(mask)) return reply(interaction, failure("The mask may only contain visible ASCII characters, with no spaces."));
        db.set(`licensemask_${scope(interaction)}`, mask);
        return reply(interaction, success("License mask set!", [{ name: "Mask", value: code(mask) }]));
    },
};
