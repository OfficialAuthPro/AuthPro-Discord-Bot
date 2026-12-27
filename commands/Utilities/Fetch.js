const { command, run, success, file } = require("../../utils/helpers");

// What /fetch can list: the Seller API type, the reply field, and the field a text file lists.
const LISTS = {
    licenses: ["fetchallkeys", "keys", "key"],
    users: ["fetchallusers", "users", "username"],
    sessions: ["fetchallsessions", "sessions", "id"],
    variables: ["fetchallvars", "vars", "name"],
    blacklists: ["fetchallblacks", "blacklists", "entity_value"],
    whitelists: ["fetchallwhites", "whitelists", "ip_address"],
    channels: ["fetchallchats", "chats", "name"],
    files: ["fetchallfiles", "files", "id"],
    webhooks: ["fetchallwebhooks", "webhooks", "id"],
    logs: ["fetchalllogs", "logs", "message"],
};

module.exports = {
    data: command("fetch", "Download every license, user, session and more as a file.")
        .addStringOption((option) => option.setName("type").setDescription("What to fetch").setRequired(true)
            .addChoices(...Object.keys(LISTS).map((name) => ({ name: name[0].toUpperCase() + name.slice(1), value: name }))))
        .addStringOption((option) => option.setName("format").setDescription("File format (default: JSON)")
            .addChoices({ name: "Text", value: "text" }, { name: "JSON", value: "json" })),
    execute(interaction) {
        const what = interaction.options.getString("type");
        const format = interaction.options.getString("format") || "json";
        const [type, field, name] = LISTS[what];
        return run(interaction, { type }, (json) => {
            const items = Array.isArray(json[field]) ? json[field] : [];
            // Text: one entry per line (the key, username, ID, name...); JSON: everything the server sent.
            const text = format === "text" ? items.map((item) => item[name]).join("\n") + "\n" : JSON.stringify(items, null, 2);
            return {
                embed: success(`Fetched ${items.length} ${what}`),
                files: [file(`${what}.${format === "text" ? "txt" : "json"}`, text)],
            };
        });
    },
};
