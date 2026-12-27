const db = require("../../utils/database");
const { command, scope, success, failure, reply } = require("../../utils/helpers");

module.exports = {
    data: command("remove-application", "Remove an application / seller key from the database.")
        .addStringOption((option) => option.setName("application").setDescription("Name of the application to remove.").setRequired(true)),
    async execute(interaction) {
        const name = interaction.options.getString("application");
        const applications = db.get(`applications_${scope(interaction)}`) || [];
        const removed = applications.find((app) => app.application === name);
        if (!removed) return reply(interaction, failure(`The application ${name} does not exist.`));

        db.set(`applications_${scope(interaction)}`, applications.filter((app) => app !== removed));
        // If it was the selected one, forget its seller key too.
        if (db.get(`token_${scope(interaction)}`) === removed.sellerkey) db.delete(`token_${scope(interaction)}`);
        return reply(interaction, success(`Application ${name} has been removed!`));
    },
};
