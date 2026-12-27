// AuthPro Discord Bot: manage an AuthPro application's licenses, users and more from Discord,
// through the AuthPro Seller API.
const fs = require("node:fs");
const path = require("node:path");
const config = require("./utils/config");
const { failure } = require("./utils/helpers");
const {
    REST, Client, GatewayIntentBits, ActivityType, Collection, Routes, MessageFlags,
} = require("discord.js");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const commands = [];
const clientCommands = new Collection();

function readCommandsFromDirectory(directory) {
    for (const file of fs.readdirSync(directory, { withFileTypes: true })) {
        const full = path.join(directory, file.name);
        if (file.isDirectory()) {
            readCommandsFromDirectory(full);
        } else if (file.isFile() && file.name.endsWith(".js")) {
            const command = require(full);
            commands.push(command.data.toJSON());
            clientCommands.set(command.data.name, command);
        }
    }
}

readCommandsFromDirectory(path.join(__dirname, "commands"));

client.on("error", console.error);
process.on("unhandledRejection", (error) => console.error("Unhandled promise rejection:", error));

client.once("clientReady", async () => {
    console.log(`Bot is now online as ${client.user.tag}`);
    const rest = new REST().setToken(config.token);
    try {
        if (config.type === "production") {
            await rest.put(Routes.applicationCommands(client.user.id), { body: commands });
            console.log(`Registered ${commands.length} commands globally.`);
        } else {
            await rest.put(Routes.applicationGuildCommands(client.user.id, config.DevelopmentServerId), { body: commands });
            console.log(`Registered ${commands.length} commands in the development server.`);
        }
    } catch (error) {
        console.error("Could not register commands:", error.rawError ?? error);
    }
    client.user.setPresence({ activities: [{ name: "AuthPro.cc", type: ActivityType.Competing }], status: "online" });
});

client.on("interactionCreate", async (interaction) => {
    // In a server, answers are only shown to the person who ran the command.
    const flags = interaction.guild ? MessageFlags.Ephemeral : undefined;

    const button = interaction.isButton() && interaction.customId.startsWith("selectapp_");
    const command = button ? null : interaction.isChatInputCommand() && clientCommands.get(interaction.commandName);
    if (!button && !command) return;
    try {
        await interaction.deferReply({ flags });
        if (button) await clientCommands.get("select-application").button(interaction);
        else await command.execute(interaction);
    } catch (error) {
        console.error(button ? "Application button failed:" : `/${interaction.commandName} failed:`, error);
        const answer = { embeds: [failure("Something went wrong running this command.")] };
        if (interaction.deferred || interaction.replied) await interaction.editReply(answer).catch(() => {});
        else await interaction.reply({ ...answer, flags }).catch(() => {});
    }
});

client.login(config.token);
