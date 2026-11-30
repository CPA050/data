# 基准 · DATUM 管理台

刷题系统（[CPA050/data](https://github.com/CPA050/data)）的管理后台。**和主站共用同一个 Cloudflare D1 数据库**，不复制数据，读写的是同一份账号与题库。

线上：**https://data-admin-aqe.pages.dev**

## 能干什么

| 功能 | 说明 |
| --- | --- |
| 概览 | 账号数、题库总量、错题/收藏数、日志条数、今日请求与活跃人数、最近 7 天柱状图 |
| 账号 | 全部账号列表：注册时间、题目数、错题数、收藏数、操作次数、最近活跃（30 分钟内标「在线」）、是否管理员、是否无密码 |
| 账号操作 | 单个删除、勾选批量删除（一次最多 50 个）、重置任意账号密码 |
| 日志 | 每次 `/api/*` 访问：时间（北京时间，精确到秒）、账号、动作、方法与路径、状态码、耗时、IP |
| 日志筛选 | 按账号、按动作关键字、按成功/失败、分页（每页 50 条） |

安全约束：**不能删除自己**，**不能删除管理员**（先从名单里去掉再删）。

## 日志是怎么来的

主站 `functions/_middleware.js` 对每个 `/api/*` 请求写一条 `activity_log`。写入走 `waitUntil`，接口响应不等日志；日志表不存在时自动跳过，不会拖挂主站。

字段：`user_id, username, method, path, action, status, duration_ms, ip, country, ua, created_at`（`created_at` 为 ISO 8601 UTC，前端换算北京时间）。

## 部署

```bash
# 1. 主站先建日志表（只需一次）
cd ../repo/fixed
npx wrangler d1 execute exam_db --remote --file migrations/0006_activity_log.sql
npx wrangler pages deploy dist --project-name data --branch main

# 2. 管理台
cd admin
node ../repo/fixed/node_modules/vite/bin/vite.js build

# 密钥（必须）
echo "<随机串>" | npx wrangler pages secret put ADMIN_SECRET --project-name data-admin
echo "shlqm,202402027" | npx wrangler pages secret put ADMIN_USERNAMES --project-name data-admin

# secret 改完要再部署一次才绑上
npx wrangler pages deploy dist --project-name data-admin --branch main
```

`wrangler.toml` 里已经把 `exam_db`（id `e4c77d09-fd67-4ac7-abe2-06825d26b8a8`）绑成 `env.exam_db`。

### 环境变量

| 名称 | 必需 | 说明 |
| --- | --- | --- |
| `ADMIN_SECRET` | 是 | 签发管理令牌的密钥，**与主站 `AUTH_SECRET` 不互通** |
| `ADMIN_USERNAMES` | 是 | 管理员名单，逗号分隔，大小写敏感；留空则谁也登不进 |

### 登录怎么校验

用主站同一张 `users` 表：用户名 + 密码（PBKDF2 校验，兼容老库明文列并自动升级哈希），再用 `ADMIN_USERNAMES` 判断是否有管理权限。管理令牌 12 小时过期，存在 `localStorage["datum:admin:token"]`。

## 本地开发

```bash
node admin/dev/server.mjs            # 8789，本地 SQLite 模拟 D1
DB_FILE=dev/test.db node dev/seed.mjs  # 造 4 个账号 + 24 题 + 60 条日志
node dev/e2e.mjs                     # Playwright 冒烟：登录/概览/账号/删除/日志/筛选/手机端
```

本地管理员：`admin / admin123456`（由 `seed.mjs` 写入）。

## 结构

```
functions/
  _lib/{http,auth,schema,admin}.js   统一响应、PBKDF2、列名探测、管理令牌
  api/admin/login.js                 登录（POST） / 是否已配置（GET）
  api/admin/stats.js                 概览统计
  api/admin/users.js                 账号列表
  api/admin/users-delete.js          删除账号（连带题库/错题/收藏）
  api/admin/logs.js                  日志分页与筛选
  api/admin/set-password.js          重置密码
web/src/{main.ts,api.ts,style.css}   单页界面（纯 TS + 事件委托）
dev/{server.mjs,d1.mjs,dbinit.mjs,seed.mjs,e2e.mjs}
```

界面沿用主站视觉：冷灰底 `#f3f4f6`、近黑 `#0a0c0f`、单一钴蓝 `#1440ff`、直角、发丝线、等宽数字。
