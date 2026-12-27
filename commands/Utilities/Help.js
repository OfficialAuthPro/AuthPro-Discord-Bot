const { EmbedBuilder, Colors } = require("discord.js");
const { command, reply } = require("../../utils/helpers");

module.exports = {
    data: command("help", "Help command for bot."),
    execute(interaction) {
        const embed = new EmbedBuilder()
            .setTitle("AuthPro help menu")
            .addFields([
                { name: "_ _", value: "This bot manages an application on [AuthPro](https://authpro.cc) through the Seller API.\n\n1. In the dashboard, open your application's **Settings > Seller API** and create a seller key.\n2. Run `/add-application` with that seller key.\n3. Run `/select-application` and pick it." },
                { name: "Licenses", value: "`/add-license` `/delete-license` `/verify-license` `/license-info` `/ban-license` `/unban-license` `/set-license-note` `/set-license-mask` `/delete-unused-licenses` `/delete-used-licenses` `/delete-all-licenses`" },
                { name: "Users", value: "`/add-user` `/delete-user` `/verify-user` `/ban-user` `/unban-user` `/extend-user` `/reset-password` `/reset-user` `/assign-user-variable` `/retrieve-user-variable` `/delete-expired-users` `/delete-all-users`" },
                { name: "Variables, lists", value: "`/add-variable` `/edit-variable` `/retrieve-variable` `/delete-variable` `/delete-all-variables` `/add-blacklist` `/delete-blacklist` `/delete-all-blacklists` `/add-whitelist` `/delete-whitelist` `/delete-all-whitelists`" },
                { name: "Chat, files, webhooks", value: "`/add-channel` `/delete-channel` `/delete-file` `/delete-files` `/create-webhook` `/delete-webhook` `/delete-all-webhooks`" },
                { name: "Other", value: "`/pause-application` `/unpause-application` `/fetch-application-stats` `/kill-session` `/kill-all-sessions` `/delete-all-logs` `/get-reseller-balance` `/add-reseller-balance` `/add-application-hash` `/reset-application-hash` `/fetch`" },
                { name: "Documentation", value: "[authpro.cc/docs#seller-api](https://authpro.cc/docs#seller-api)" },
            ])
            .setColor(Colors.Blue)
            .setFooter({ text: "AuthPro Discord Bot" })
            .setTimestamp();
        return reply(interaction, embed);
    },
};
