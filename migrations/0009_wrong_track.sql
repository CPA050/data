-- 0009: 错题本计数与掌握进度
-- 同一道题反复错只保留一条记录，用 wrong_count 记错误次数；
-- 在错题重练里连对 3 次就自动移出错题本（right_streak 记连对次数）。
ALTER TABLE wrong_questions ADD COLUMN wrong_count INTEGER NOT NULL DEFAULT 1;
ALTER TABLE wrong_questions ADD COLUMN right_streak INTEGER NOT NULL DEFAULT 0;
ALTER TABLE wrong_questions ADD COLUMN last_at TEXT;
