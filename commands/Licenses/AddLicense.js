const db = require("../../utils/database");
const { command, scope, success, failure, reply, file, run } = require("../../utils/helpers");

module.exports = {
    data: command("add-license", "Add key. You must specify the optional parameters the first time. After that they're saved.")
        .addNumberOption((option) => option.setName("expiry").setDescription("How many days?").setMinValue(0.01))
        .addStringOption((option) => option.setName("level").setDescription("What level?").setMaxLength(64))
        .addIntegerOption((option) => option.setName("amount").setDescription("What amount? (1-20)").setMinValue(1).setMaxValue(20))
        .addStringOption((option) => option.setName("character").setDescription("Mask characters")
            .addChoices({ name: "Random", value: "1" }, { name: "Uppercase", value: "2" }, { name: "Lowercase", value: "3" }))
        .addStringOption((option) => option.setName("note").setDescription("Note, Default is \"Added by AuthPro Discord Bot\"").setMaxLength(200)),
    async execute(interaction) {
        const o = interaction.options;
        const saved = db.get(`licenseAdd_${scope(interaction)}`) || {};
        const settings = {
            days: o.getNumber("expiry") ?? saved.days,
            level: o.getString("level") ?? saved.level ?? "1",
            amount: o.getInteger("amount") ?? saved.amount ?? 1,
            character: o.getString("character") ?? saved.character ?? "1",
            note: o.getString("note") ?? saved.note ?? "Added by AuthPro Discord Bot",
        };
        if (!settings.days) return reply(interaction, failure("Specify expiry (days) the first time; it is saved for next time."));

        return run(interaction, {
            type: "add",
            expiry: settings.days,
            level: settings.level,
            amount: settings.amount,
            character: settings.character,
            note: settings.note,
            mask: db.get(`licensemask_${scope(interaction)}`), // unset: the server's own key format
        }, (json) => {
            db.set(`licenseAdd_${scope(interaction)}`, settings);
            const keys = json.keys || [json.key];
            const list = keys.join("\n");
            const embed = success(keys.length === 1 ? "License created" : `${keys.length} licenses created`, [
                { name: "Expiry", value: `${settings.days} day(s)`, inline: true },
                { name: "Level", value: String(settings.level).slice(0, 64), inline: true },
            ]);
            // In a code block when it fits; otherwise (or if a key could break the block) as keys.txt.
            if (list.length <= 1000 && !list.includes("`")) return embed.setDescription("```\n" + list + "\n```");
            return { embed, files: [file("keys.txt", list + "\n")] };
        });
    },
};
