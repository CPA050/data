-- 0006_activity_log.sql —— 访问日志（管理台用）
-- 记录每次 /api/* 调用：谁、做了什么、什么时候（毫秒精度 ISO 时间）、结果如何
-- 由主站 functions/_middleware.js 异步写入，不阻塞接口响应。

CREATE TABLE IF NOT EXISTS activity_log (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     TEXT,
  username    TEXT,
  method      TEXT NOT NULL,
  path        TEXT NOT NULL,
  action      TEXT NOT NULL DEFAULT '',
  status      INTEGER NOT NULL DEFAULT 0,
  duration_ms INTEGER NOT NULL DEFAULT 0,
  ip          TEXT NOT NULL DEFAULT '',
  country     TEXT NOT NULL DEFAULT '',
  ua          TEXT NOT NULL DEFAULT '',
  created_at  TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_activity_created ON activity_log (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_user ON activity_log (username, id DESC);
CREATE INDEX IF NOT EXISTS idx_activity_action ON activity_log (action, id DESC);
