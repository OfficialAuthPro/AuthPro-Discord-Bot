// Settings come from .env next to package.json (see .env.example), or from the environment.
const path = require("node:path");

try {
    process.loadEnvFile(path.join(__dirname, "..", ".env"));
} catch (error) {
    if (error.code !== "ENOENT") throw error;
}

const { TOKEN, DEVELOPMENT_SERVER_ID, TYPE = "development", AUTHPRO_URL = "https://authpro.cc" } = process.env;

if (!TOKEN) throw new Error("Missing TOKEN (your Discord bot token) in .env");
if (TYPE !== "production" && !DEVELOPMENT_SERVER_ID) {
    throw new Error("Missing DEVELOPMENT_SERVER_ID in .env (or set TYPE=production to register commands globally)");
}

// Seller keys travel to this address, so it must be HTTPS. Plain HTTP is allowed only to this computer, for testing.
const url = new URL(AUTHPRO_URL);
const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) {
    throw new Error("AUTHPRO_URL must start with https://");
}

module.exports = {
    token: TOKEN,
    DevelopmentServerId: DEVELOPMENT_SERVER_ID,
    type: TYPE,
    url: url.origin,
};
