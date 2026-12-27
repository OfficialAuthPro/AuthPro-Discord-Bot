const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("kill-session", "End one client session.")
        .addStringOption((option) => option.setName("sessid").setDescription("Session ID (from /fetch sessions)").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "kill", sessid: o.getString("sessid") });
    },
};
