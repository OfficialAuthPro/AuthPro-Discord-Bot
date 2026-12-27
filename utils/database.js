// A small key-value store in SQLite (built into Node.js, no native modules to compile).
// It holds each server's applications and seller keys: keep data.sqlite private and out of git.
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

const db = new DatabaseSync(process.env.DATABASE_PATH || path.join(__dirname, "..", "data.sqlite"));
db.exec("CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL)");

const read = db.prepare("SELECT value FROM kv WHERE key = ?");
const write = db.prepare("INSERT INTO kv (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value");
const remove = db.prepare("DELETE FROM kv WHERE key = ?");

module.exports = {
    get(key) {
        const row = read.get(key);
        return row ? JSON.parse(row.value) : null;
    },
    set(key, value) {
        write.run(key, JSON.stringify(value));
    },
    delete(key) {
        remove.run(key);
    },
};
