const { ButtonBuilder, ButtonStyle, ActionRowBuilder } = require("discord.js");
const db = require("../../utils/database");
const { command, scope, info, success, failure, reply } = require("../../utils/helpers");

module.exports = {
    data: command("select-application", "Select an application / seller key to use."),
    async execute(interaction) {
        const applications = db.get(`applications_${scope(interaction)}`) || [];
        if (applications.length === 0) {
            return reply(interaction, info(`Hey ${interaction.user.username} 👋`, "Please use the `/add-application` command to add applications."));
        }

        // The user ID in each button lets index.js refuse clicks from anyone else.
        const buttons = applications.map((app) =>
            new ButtonBuilder().setCustomId(`selectapp_${app.id}_${interaction.user.id}`).setLabel(app.application).setStyle(ButtonStyle.Primary));
        const rows = [];
        for (let i = 0; i < buttons.length; i += 5) rows.push(new ActionRowBuilder().addComponents(buttons.slice(i, i + 5)));

        return reply(interaction, info(`Hey ${interaction.user.username} 👋`,
            "Please select below the application you want to use with the bot.\n\n" +
            "🔔 **Note:** To add new applications, use the `/add-application` command.\n" +
            "⚠️ **Reminder:** You can only select one application at a time."), { content: "Select an application to use:", components: rows });
    },
    // A click on one of the buttons above (index.js sends it here).
    async button(interaction) {
        // selectapp_<application id>_<user id>: only the person who opened the menu may pick.
        const [, id, owner] = interaction.customId.split("_");
        if (owner !== interaction.user.id) return reply(interaction, failure("This menu belongs to someone else. Run /select-application yourself."));
        const applications = db.get(`applications_${scope(interaction)}`) || [];
        const selected = applications.find((app) => app.id === id);
        if (!selected) return reply(interaction, failure("The selected application does not exist."));
        db.set(`token_${scope(interaction)}`, selected.sellerkey);
        return reply(interaction, success(`Application ${selected.application} selected`, [
            { name: "Next step", value: "Every command now uses this application." },
        ]));
    },
};
