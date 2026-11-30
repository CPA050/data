// dev/dbinit.mjs —— 本地 SQLite 建表（与线上 D1 结构一致，够联调用）
export function initSchema(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS users (
    username TEXT PRIMARY KEY,
    password_hash TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.exec(`CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL, q TEXT NOT NULL,
    opts TEXT NOT NULL DEFAULT '[]', a TEXT NOT NULL DEFAULT '""',
    chapter TEXT NOT NULL DEFAULT '', subject TEXT NOT NULL DEFAULT '默认题库',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.exec(`CREATE TABLE IF NOT EXISTS wrong_questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL, q TEXT NOT NULL,
    opts TEXT NOT NULL DEFAULT '[]', a TEXT NOT NULL DEFAULT '""',
    chapter TEXT NOT NULL DEFAULT '', subject TEXT NOT NULL DEFAULT '默认题库',
    user_choice TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.exec(`CREATE TABLE IF NOT EXISTS favorites (
    user_id TEXT NOT NULL, question_id INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (user_id, question_id)
  )`);
  db.exec(`CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.exec(`INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES ('allow_register', '1', datetime('now'))`);
  db.exec(`CREATE TABLE IF NOT EXISTS activity_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT, username TEXT,
    method TEXT NOT NULL, path TEXT NOT NULL, action TEXT NOT NULL DEFAULT '',
    status INTEGER NOT NULL DEFAULT 0, duration_ms INTEGER NOT NULL DEFAULT 0,
    ip TEXT NOT NULL DEFAULT '', country TEXT NOT NULL DEFAULT '',
    ua TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
  )`);
}
