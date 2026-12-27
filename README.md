# AuthPro Discord Bot

Discord bot for [AuthPro](https://authpro.cc), the hosted license key and account system. It manages an application's licenses, users, variables, blacklist, sessions and resellers from Discord through the AuthPro **Seller API**.

[Documentation](https://authpro.cc/docs#seller-api) · [Dashboard](https://authpro.cc/dashboard) · [GitHub](https://github.com/OfficialAuthPro)

## Support

We provide **no support** for hosting this bot. If this page and the documentation aren't enough, learn more about Node.js and Discord bots first.

## Requirements

- Node.js 22.13 or newer. The only package is discord.js; storage uses SQLite built into Node.js.
- A Discord bot token from the [Discord Developer Portal](https://discord.com/developers/applications). The bot needs the `bot` and `applications.commands` scopes and no privileged intents.

## Setup

1. In the AuthPro dashboard, open your application's **Settings > Seller API** and create a seller key.
2. Copy `.env.example` to `.env` and fill in `TOKEN` and `DEVELOPMENT_SERVER_ID` (your server's ID).
3. Run `npm install`, then `npm start`.
4. In Discord, run `/add-application` with your seller key, then `/select-application`.

`TYPE=development` registers the commands in `DEVELOPMENT_SERVER_ID` only, straight away. `TYPE=production` registers them in every server the bot is in, which can take a while to appear.

## Security

- In a server, only **administrators** see the commands. To let another role use them, go to **Server Settings > Integrations > AuthPro Discord Bot**. In direct messages each person has their own applications.
- Answers in a server are only visible to the person who ran the command.
- Seller keys are stored in `data.sqlite` next to the bot, per server (or per person in DMs). Anyone with a seller key can create and delete your keys: keep `data.sqlite` and `.env` private and never commit them (`.gitignore` already leaves them out).
- Seller keys are sent in a POST body over HTTPS, never in a URL, and are never shown in Discord.

## Commands

| Group | Commands |
| --- | --- |
| Settings | `/add-application` `/select-application` `/remove-application` `/set-license-mask` `/pause-application` `/unpause-application` |
| Licenses | `/add-license` `/delete-license` `/verify-license` `/license-info` `/ban-license` `/unban-license` `/set-license-note` `/delete-unused-licenses` `/delete-used-licenses` `/delete-all-licenses` |
| Users | `/add-user` `/delete-user` `/verify-user` `/ban-user` `/unban-user` `/extend-user` `/reset-password` `/reset-user` `/assign-user-variable` `/retrieve-user-variable` `/delete-expired-users` `/delete-all-users` |
| Variables | `/add-variable` `/edit-variable` `/retrieve-variable` `/delete-variable` `/delete-all-variables` |
| Blacklists | `/add-blacklist` `/delete-blacklist` `/delete-all-blacklists` |
| Whitelists | `/add-whitelist` `/delete-whitelist` `/delete-all-whitelists` |
| Chats | `/add-channel` `/delete-channel` |
| Files | `/delete-file` `/delete-files` |
| Webhooks | `/create-webhook` `/delete-webhook` `/delete-all-webhooks` |
| Sessions | `/kill-session` `/kill-all-sessions` |
| Logs | `/delete-all-logs` |
| Resellers | `/get-reseller-balance` `/add-reseller-balance` |
| Utilities | `/fetch-application-stats` `/add-application-hash` `/reset-application-hash` `/fetch` `/help` |

Commands that delete many things at once (`/delete-all-…`, `/delete-unused-licenses`, `/delete-used-licenses`, `/delete-expired-users`, `/delete-files`) need `confirm: True`; without it nothing is deleted.

`/pause-application` stops sign-ins and freezes key time, so customers lose none while it is paused. `/unpause-application` undoes both.

`/add-license` remembers its last expiry, level, amount, character set and note, so after the first time you can run it without options. It uses the mask set with `/set-license-mask`, or AuthPro's own key format if none is set. Up to 20 keys at a time.

`/fetch` sends every license, user, session, variable, blacklist or whitelist entry, chat channel, file, webhook or client log as a JSON or text file.

## Adding a command

Each file in `commands/` is one command. Most are a few lines:

```js
const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("verify-license", "Verify a license key exists.")
        .addStringOption((option) => option.setName("license").setDescription("License key to verify").setRequired(true)),
    execute: (interaction) => run(interaction, { type: "verify", key: interaction.options.getString("license") }),
};
```

`run` calls the Seller API with the selected application's seller key and shows the server's answer. The Seller API types are listed in the [documentation](https://authpro.cc/docs#seller-api).
