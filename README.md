# 繪俄史藝術高等學院 — 校內聯網系統

虛構的日式藝術高等學院網站。傳統名門校風格（深藏青 × 金 × 米白），含對外招生站台與登入後的校內聯網系統。

## 技術架構

- **Next.js 15**（App Router）
- **Better Auth** — 認證（username 登入、三角色、無真實 email）
- **Payload CMS 3** — 後台內容管理
- **MongoDB** — 資料庫（Payload 與 Better Auth 共用）
- **next-intl** — 多語（繁體中文 / 英文）

## 設計重點

| 區塊     | 風格                                 |
| -------- | ------------------------------------ |
| 對外站台 | 古典莊重，襯線標題，金線分隔         |
| 校內聯網 | 資訊密集的老派校務系統質感，方角設計 |

主色：藏青 `#1B2D4E` × 金 `#C9A84C` × 米白 `#F5F0E8`

## 功能

- 對外：招生介紹、校園活動、關於學院
- 內聯網（需登入）：公告欄、課表、班級／社團相簿、社團、個人設定
- 相簿：學生可自由上傳，**上傳即顯示、無需審核**；僅上傳者本人或教師可下架
- 教師後台：Payload admin 面板（`/admin`）

## 帳號機制

註冊時無真實電郵，系統依 username 自動產生 `{username}@psmas.edu`。
忘記密碼僅能透過教務處（教師後台）重設。

## 安裝

需要 Node.js 20.9+ 與本機或雲端 MongoDB。

```bash
# 1. 安裝依賴
pnpm install        # 或 npm install

# 2. 設定環境變數
cp .env.example .env
# 編輯 .env，填入 MongoDB 連線字串與隨機密鑰

# 3. 初始化測試資料（可選）
pnpm seed

# 4. 啟動開發伺服器
pnpm dev
```

## 路徑

| 路徑            | 說明               |
| --------------- | ------------------ |
| `/zh-TW`        | 中文首頁           |
| `/en`           | 英文首頁           |
| `/zh-TW/login`  | 登入               |
| `/zh-TW/portal` | 校內聯網（需登入） |
| `/admin`        | Payload 教師後台   |

## 測試帳號（執行 seed 後）

- 學生：`yui` / `test1234`
- 教師：`sensei` / `test1234`（需手動將 role 改為 teacher）

## 路由保護

雙層防護：

1. `middleware.ts` — 邊緣層檢查 session cookie，未登入導向 `/login`
2. `(intranet)/layout.tsx` — Server Component 透過 `requireSession()` 二次驗證角色

middleware 在 edge runtime 無法直連 MongoDB，故角色細查放在頁面層。

## 目錄結構

```
src/
├── app/
│   ├── [locale]/
│   │   ├── (public)/      對外站台
│   │   └── (intranet)/    校內聯網（需登入）
│   ├── (payload)/         Payload admin + API
│   └── api/auth/          Better Auth handler
├── collections/           Payload Collections
├── components/
│   ├── public/            對外站台元件
│   ├── intranet/          內聯網元件
│   └── ui/                共用元件
├── i18n/                  next-intl 設定
├── lib/                   auth / db / session
└── scripts/               seed
messages/                  zh-TW.json / en.json
```

## 後續開發備註

- 課表目前為靜態範例資料，可新增 `Courses` collection 與課表關聯
- 相簿上傳走 Payload REST API（`/api/media`、`/api/albums`），上傳者由 collection hook 自動記錄
- Payload 與 Better Auth 共用同一個 MongoDB，但各自管理 user 文件；正式環境建議統一 user schema 或加同步機制
