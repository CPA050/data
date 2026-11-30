-- 0007_settings.sql —— 站点开关（管理台可改）
-- allow_register: '1' 允许注册（默认），'0' 禁止注册；老用户登录不受影响

CREATE TABLE IF NOT EXISTS settings (
  key        TEXT PRIMARY KEY,
  value      TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES ('allow_register', '1', datetime('now'));
