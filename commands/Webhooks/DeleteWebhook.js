const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("delete-webhook", "Delete a webhook.")
        .addStringOption((option) => option.setName("webhookid").setDescription("Webhook ID (from /fetch webhooks)").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "delwebhook", webid: o.getString("webhookid") });
    },
};
