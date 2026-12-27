const { command, run, success, file } = require("../../utils/helpers");

// What /fetch can list: the Seller API type, the reply field, and the field a text file lists.
const LISTS = { licenses: ["fetchallkeys", "keys", "key"], users: ["fetchallusers", "users", "username"], sessions: ["fetchallsessions", "sessions", "id"] };

module.exports = {
    data: command("fetch", "Download every license, user or session as a file.")
        .addStringOption((option) => option.setName("type").setDescription("What to fetch").setRequired(true)
            .addChoices({ name: "Licenses", value: "licenses" }, { name: "Users", value: "users" }, { name: "Sessions", value: "sessions" }))
        .addStringOption((option) => option.setName("format").setDescription("File format (default: JSON)")
            .addChoices({ name: "Text", value: "text" }, { name: "JSON", value: "json" })),
    execute(interaction) {
        const what = interaction.options.getString("type");
        const format = interaction.options.getString("format") || "json";
        const [type, field, name] = LISTS[what];
        return run(interaction, { type }, (json) => {
            const items = Array.isArray(json[field]) ? json[field] : [];
            // Text: one key, username or session ID per line; JSON: everything the server sent.
            const text = format === "text" ? items.map((item) => item[name]).join("\n") + "\n" : JSON.stringify(items, null, 2);
            return {
                embed: success(`Fetched ${items.length} ${what}`),
                files: [file(`${what}.${format === "text" ? "txt" : "json"}`, text)],
            };
        });
    },
};
