const crypto = require("node:crypto");
const db = require("../../utils/database");
const seller = require("../../utils/seller");
const { command, scope, code, success, failure, reply } = require("../../utils/helpers");

module.exports = {
    data: command("add-application", "Add an application / seller key to the database.")
        .addStringOption((option) => option.setName("sellerkey").setDescription("Enter your seller key (application Settings > Seller API).").setRequired(true))
        .addStringOption((option) => option.setName("application").setDescription("Enter your application name (letters and numbers).").setMaxLength(32)),
    async execute(interaction) {
        const sellerkey = interaction.options.getString("sellerkey").trim();
        const applications = db.get(`applications_${scope(interaction)}`) || [];
        // Never default to part of the seller key: the name is shown on buttons.
        const application = interaction.options.getString("application") || `Application${applications.length + 1}`;

        if (!/^[a-zA-Z0-9]+$/.test(application)) return reply(interaction, failure("Your application name can only contain letters and numbers."));
        if (applications.length >= 25) return reply(interaction, failure("You can add up to 25 applications. Remove one with /remove-application first."));
        if (applications.some((app) => app.application === application)) return reply(interaction, failure(`The application ${application} already exists.`));
        if (applications.some((app) => app.sellerkey === sellerkey)) return reply(interaction, failure("This seller key has already been added."));

        // Looking up a key that can't exist checks the seller key: a wrong one answers "Seller key is invalid".
        const check = await seller(sellerkey, { type: "verify", key: `bot-check-${crypto.randomUUID()}` });
        if (!check.success && check.message !== "Key not found") {
            return reply(interaction, failure(check.message).addFields([{ name: "Note:", value: "Your seller key is most likely invalid, or the Seller API is turned off." }]));
        }

        applications.push({ application, sellerkey, id: crypto.randomBytes(12).toString("hex") });
        db.set(`applications_${scope(interaction)}`, applications);
        return reply(interaction, success(`Application with name ${application} has been added!`, [
            { name: "Next Step", value: "Please use the command `/select-application` to start using this bot" },
            { name: "Application", value: code(application) },
        ]));
    },
};
