const { command, run, success, code } = require("../../utils/helpers");

module.exports = {
    data: command("create-webhook", "Create a webhook.")
        .addStringOption((option) => option.setName("baseurl").setDescription("HTTPS URL the server calls").setRequired(true))
        .addStringOption((option) => option.setName("name").setDescription("Webhook name").setMaxLength(128))
        .addStringOption((option) => option.setName("events").setDescription("Events, comma separated (default: client.webhook)"))
        .addBooleanOption((option) => option.setName("authed").setDescription("Let client programs call it through the server (default: false)")),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "addwebhook", baseurl: o.getString("baseurl"), name: o.getString("name"), events: o.getString("events"), authed: o.getBoolean("authed") ? 1 : 0 }, (json) => success(json.message, [
                { name: "Webhook ID", value: code(json.webid) },
                { name: "Signing secret", value: code(json.secret) + " (shown once; it signs each call so the receiver can check it came from AuthPro)" },
            ]));
    },
};
