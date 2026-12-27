const { command, run, success, code } = require("../../utils/helpers");

module.exports = {
    data: command("license-info", "Info on a license key.")
        .addStringOption((option) => option.setName("license").setDescription("License key").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "info", key: o.getString("license") }, (json) => {
            const key = json.info || {};
            const when = (value) => (value ? `<t:${Math.floor(Date.parse(value) / 1000)}:f>` : "Never");
            return success("License information", [
                { name: "Key", value: code(key.key) },
                { name: "Status", value: key.enabled ? (key.paused ? "Paused" : "Active") : "Banned", inline: true },
                { name: "Level", value: code(key.level), inline: true },
                { name: "Device limit", value: String(key.max_hwid ?? 0), inline: true },
                { name: "Created", value: when(key.created_at), inline: true },
                { name: "First used", value: when(key.first_used_at), inline: true },
                { name: "Expires", value: key.expires_at ? when(key.expires_at) : key.duration_seconds ? "On first use" : "Never", inline: true },
                { name: "Used by", value: code(key.redeemed_by || "Nobody"), inline: true },
                { name: "Created by", value: code(key.created_by_name || "Developer"), inline: true },
                { name: "Note", value: code(key.note || "None") },
            ]);
        });
    },
};
