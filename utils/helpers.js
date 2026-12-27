// Shared pieces for the commands: who the data belongs to, the selected seller key, and replies.
const {
    SlashCommandBuilder, EmbedBuilder, Colors, AttachmentBuilder, PermissionFlagsBits, InteractionContextType,
} = require("discord.js");
const db = require("./database");
const seller = require("./seller");

const FOOTER = { text: "AuthPro Discord Bot" };

// Every command starts here. In a server only administrators see the commands until the server's
// Integrations settings allow other roles; in direct messages each person has their own applications.
function command(name, description) {
    return new SlashCommandBuilder()
        .setName(name)
        .setDescription(description)
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .setContexts(InteractionContextType.Guild, InteractionContextType.BotDM);
}

// Applications and seller keys are stored per Discord server, or per person in direct messages.
const scope = (interaction) => (interaction.guild ? interaction.guild.id : interaction.user.id);

// Wraps text from users or the server in inline code, so it can't add mentions, links or formatting.
function code(value) {
    const text = String(value ?? "").replace(/`/g, "'").replace(/\s+/g, " ").slice(0, 1000);
    return text ? `\`${text}\`` : "`(empty)`";
}

const success = (title, fields = []) =>
    new EmbedBuilder().setTitle(title.slice(0, 256)).addFields(fields).setColor(Colors.Green).setFooter(FOOTER).setTimestamp();

const failure = (reason) =>
    new EmbedBuilder().setTitle("Failure").addFields([{ name: "Reason:", value: code(reason) }]).setColor(Colors.Red).setFooter(FOOTER).setTimestamp();

const info = (title, description) =>
    new EmbedBuilder().setTitle(title).setDescription(description).setColor(Colors.Blue).setFooter(FOOTER).setTimestamp();

const reply = (interaction, embed, extra = {}) => interaction.editReply({ embeds: [embed], ...extra });

// Long output (key lists, JSON) goes in a file rather than a message, which Discord caps at 2000 characters.
const file = (name, text) => new AttachmentBuilder(Buffer.from(text, "utf8"), { name });

// The seller key of the application chosen with /select-application, or null after saying how to set one.
async function sellerKey(interaction) {
    const key = db.get(`token_${scope(interaction)}`);
    if (!key) {
        await reply(interaction, info("No application selected",
            "Your `SellerKey` **has not been set!**\nRun `/add-application`, then `/select-application`."));
        return null;
    }
    return key;
}

// Calls the Seller API with the selected application's key and answers with the result.
// onSuccess(json) may return an embed, or { embed, files }; by default the server's message is shown.
async function run(interaction, params, onSuccess) {
    const key = await sellerKey(interaction);
    if (!key) return;
    const json = await seller(key, params);
    if (!json.success) return reply(interaction, failure(json.message));
    const result = onSuccess ? onSuccess(json) : success(json.message);
    if (result instanceof EmbedBuilder) return reply(interaction, result);
    return reply(interaction, result.embed, { files: result.files || [] });
}

// Commands that delete many things at once need confirm: True, so a misclick can't wipe an application.
const confirmOption = (builder) =>
    builder.addBooleanOption((option) => option.setName("confirm").setDescription("Set to True to confirm. This cannot be undone.").setRequired(true));

function runConfirmed(interaction, params, onSuccess) {
    if (interaction.options.getBoolean("confirm") !== true) {
        return reply(interaction, failure("Nothing was deleted. Run the command again with confirm: True."));
    }
    return run(interaction, params, onSuccess);
}

module.exports = { command, scope, code, success, failure, info, reply, file, sellerKey, run, confirmOption, runConfirmed };
