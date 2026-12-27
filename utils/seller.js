// Calls the AuthPro Seller API. The seller key goes in a POST form body, never in the URL,
// so it stays out of web logs. Every answer is {"success": bool, "message": string, ...}; this never throws.
const config = require("./config");

const MAX_REPLY_BYTES = 8 * 1024 * 1024;

async function seller(sellerkey, params) {
    const body = new URLSearchParams({ sellerkey });
    for (const [name, value] of Object.entries(params)) {
        if (value !== null && value !== undefined && value !== "") body.set(name, String(value));
    }
    try {
        const response = await fetch(`${config.url}/v1/seller/`, {
            method: "POST",
            body,
            redirect: "error", // a redirect could carry the seller key somewhere else
            signal: AbortSignal.timeout(15000),
        });
        const text = await response.text();
        if (text.length > MAX_REPLY_BYTES) return { success: false, message: "The AuthPro server's answer was too large" };
        const json = JSON.parse(text);
        if (typeof json !== "object" || json === null || typeof json.success !== "boolean") throw new Error("bad reply");
        if (typeof json.message !== "string") json.message = json.success ? "Done" : "Request failed";
        return json;
    } catch {
        return { success: false, message: "Could not reach the AuthPro server" };
    }
}

module.exports = seller;
