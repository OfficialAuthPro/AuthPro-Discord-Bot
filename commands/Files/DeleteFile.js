const { command, run } = require("../../utils/helpers");

module.exports = {
    data: command("delete-file", "Delete a file.")
        .addStringOption((option) => option.setName("fileid").setDescription("File ID (from /fetch files)").setRequired(true)),
    execute: (interaction) => {
        const o = interaction.options;
        return run(interaction, { type: "delfile", fileid: o.getString("fileid") });
    },
};
