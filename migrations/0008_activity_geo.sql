-- activity_log 定位字段（管理台展示 IP 归属与设备定位用）
ALTER TABLE activity_log ADD COLUMN city TEXT;
ALTER TABLE activity_log ADD COLUMN region TEXT;
ALTER TABLE activity_log ADD COLUMN tz TEXT;
ALTER TABLE activity_log ADD COLUMN lat REAL;
ALTER TABLE activity_log ADD COLUMN lng REAL;
ALTER TABLE activity_log ADD COLUMN acc REAL;
ALTER TABLE activity_log ADD COLUMN geo_src TEXT;

-- 逆地理结果缓存（避免每次都很慢地请求外部服务）
CREATE TABLE IF NOT EXISTS geo_cache (
  key TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  raw TEXT,
  created_at TEXT NOT NULL
);
