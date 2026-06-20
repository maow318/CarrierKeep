# CarrierKeep

SIMHub 的配套静态内容站，用 Markdown 结构化记录全球运营商的保号规则，包括保号周期、最低充值金额、触发延期方式、官方查询渠道和最后核实日期。

## 技术栈

- Astro 静态站点生成
- Tailwind CSS 排版
- 每个运营商一条 Markdown + frontmatter，位于 `content/carriers/`
- 构建产物为纯静态文件，可部署到 Cloudflare Pages

## 本地开发

```bash
npm install
npm run dev
```

如果使用 pnpm，也可以运行：

```bash
pnpm install
pnpm run dev
```

常用命令：

```bash
npm run build
npm run preview
```

## 项目结构

```text
content/carriers/        运营商 Markdown 数据
src/pages/index.astro    首页列表、搜索、地区筛选、排序
src/pages/carriers/      运营商详情页
src/pages/api/           静态 JSON 输出
src/lib/carriers.ts      读取和格式化运营商数据
src/site.config.ts       站点名称、GitHub 编辑链接配置
```

## 新增运营商

在 `content/carriers/` 新建一个 Markdown 文件，例如 `example-carrier.md`：

```yaml
---
slug: example-carrier
name: Example Carrier
region: 英国
network: Example Network
mvno: true
currency: GBP
retention_period_days: 180
trigger_methods:
  - topup
  - call
  - sms
  - data
min_topup_amount: 5
official_check_methods:
  - app
  - website
ussd_code: ""
official_url: "https://example.com"
notes: |
  写清楚规则细节、坑点、社区实测和来源。
last_verified: 2026-06-20
verified_by: "community"
confidence: low
---

这里写完整 Markdown 正文。
```

字段说明：

- `retention_period_days`：保号周期，单位为天
- `trigger_methods`：可选 `topup`、`call`、`sms`、`data`
- `official_check_methods`：可选 `app`、`website`、`ussd`、`store`、`hotline`
- `confidence`：可选 `high`、`medium`、`low`

## 贡献流程

1. Fork 仓库
2. 修改或新增 `content/carriers/*.md`
3. 尽量补充官方链接、截图日期或近期实测记录
4. 提交 Pull Request

详情页底部的「提交修正」按钮使用 GitHub edit-in-place URL。仓库地址配置在 `src/site.config.ts`。

## JSON 输出

构建后会生成：

```text
/api/carriers.json
```

这份 JSON 汇总所有运营商 frontmatter 字段，并附带 `markdownPath` 与 `editUrl`，未来可供 SIMHub App 直接 fetch 使用。

## 部署到 Cloudflare Pages

Cloudflare Pages 推荐设置：

- Framework preset：Astro
- Build command：`npm run build`
- Build output directory：`dist`
- Node.js version：建议使用当前 LTS

项目不依赖 Cloudflare Workers、KV 或任何后端数据库。
