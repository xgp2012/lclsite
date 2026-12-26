# LCL 官网（产品介绍落地页）

`D:\LCL\website\` —— LCL（Light Craft Launcher）的产品介绍落地页。
Nuxt 4 + TypeScript，纯静态预渲染（SSG），不依赖任何服务端运行时。

## 环境要求

- Node.js ≥ 22（实测 v24.22.1）
- pnpm 11（实测 11.24.0）

## 开发

```bash
pnpm install     # 安装依赖，postinstall 会自动执行 nuxt prepare
pnpm dev         # 开发服务器，默认 http://localhost:3000
```

## 构建

```bash
pnpm generate    # 静态站点生成（推荐）：预渲染 / 与 404.html 到 .output/public
pnpm build       # 同上，本项目 nitro preset 为 static，产物同样在 .output/public
```

两者产物一致。`nuxt.config.ts` 里 `nitro.preset = 'static'`，所以 `build` 也会走预渲染。

## 产物在哪

| 路径 | 内容 |
|---|---|
| `.output/public/` | **最终静态产物**，整个目录扔到任意静态托管即可 |
| `.output/public/index.html` | 首页（预渲染完整 HTML） |
| `.output/public/404.html` | 404 兜底页 |
| `.output/public/_nuxt/` | JS / CSS 资源 |
| `.output/public/robots.txt`、`favicon.svg`、`_headers` | 来自 `public/` 的静态文件 |

本地预览产物：

```bash
node scripts/serve.mjs 4319    # 起一个极简静态服务器，访问 http://localhost:4319
```

## 校验

```bash
pnpm verify            # 文案合规 + 零遥测，两项都跑
pnpm verify:copy       # 把 §2.4 / §2.5 原文与根目录 plan.md 逐字比对 + 措辞红线
pnpm verify:telemetry  # 扫描产物与源码：无外部资源请求、无统计/广告 SDK、无字体 CDN
```

`verify:telemetry` 需要先构建（读取 `.output/public`）。

## 目录结构

```
website/
├─ app/
│  ├─ pages/index.vue              # 首页，组合各区块 + SEO / JSON-LD
│  ├─ error.vue                    # 404
│  ├─ components/
│  │  ├─ SiteHeader.vue            # 顶栏 + 跳转链接 + 主题切换
│  │  ├─ SiteFooter.vue            # 页脚：双许可、版本号占位
│  │  ├─ ThemeToggle.vue           # 跟随系统 / 夜间 / 日间 三态切换
│  │  └─ sections/                 # 自动注册为 <SectionsXxxSection>
│  │     ├─ HeroSection.vue        # 定位 + 主 CTA + 次要 CTA + 边界速览面板
│  │     ├─ PillarsSection.vue     # 三个核心卖点
│  │     ├─ SandboxSection.vue     # 三档对比表 + 逐档"能挡 / 挡不住"
│  │     ├─ TargetsSection.vue     # 量化目标（全部标"目标"）
│  │     ├─ BoundarySection.vue    # §2.4 原文 + §2.5 短板速查表
│  │     └─ FaqSection.vue         # 常见问题
│  ├─ data/
│  │  ├─ spec.ts                   # ⚠️ §2.4 / §2.5 原文，不要改字
│  │  └─ content.ts                # 站点自己的补充说明（三档细节、目标、FAQ）
│  ├─ locales/index.ts             # i18n 结构预留（v1 只有 zh-CN）
│  ├─ utils/site.ts                # 站点常量 + 下载地址占位
│  └─ assets/css/                  # tokens.css / base.css / components.css
├─ public/                         # robots.txt、favicon.svg、_headers
├─ scripts/                        # 校验脚本 + 本地预览服务器
└─ nuxt.config.ts
```

## 替换下载地址

所有下载入口集中在 **`app/utils/site.ts`** 的 `DOWNLOAD` 常量里：

```ts
export const DOWNLOAD = {
  ready: false,           // ← 改成 true，按钮才会变成可点击的链接
  portable:  { href: '#download-portable-placeholder', ... },
  installer: { href: '#download-installer-placeholder', ... },
  checksums: { href: '#checksums-placeholder', ... },
  repository: '#repository-placeholder',
}
```

`ready` 为 `false` 时，Hero 的主按钮渲染成不可点击的"下载暂未开放"，页脚的源码仓库是不可点击的占位文本——**不会伪造任何 GitHub Release 链接**。

版本号占位在 `SITE.version`（当前 `0.0.0-dev`），同时出现在页脚。

## 硬约束（改动前先读）

1. **零遥测**：不引入任何统计 / 分析 / 广告 SDK，不加载在线字体 CDN，不加载任何第三方脚本。`pnpm verify:telemetry` 会把这类东西在构建期拦下来。CSS 里也不要用 `url(https://...)`。
2. **字体**：只用系统字体栈（见 `assets/css/tokens.css` 的 `--font-sans`），不引任何 webfont。
3. **文案**：`docs/website-copy-rules.md` 是硬约束。`app/data/spec.ts` 里的 `securityBoundary`（§2.4）与 `shortfalls`（§2.5）必须与根目录 `plan.md` 逐字一致；`pnpm verify:copy` 会逐行比对。
4. **措辞红线**：不出现 HMCL / PCL2 的名字，不出现"绝对 / 100% / 永久 / 零风险"，不写比较句。§2.5 原文里的"绝对安全"是唯一例外（原文保留）。
5. **数字必须标"目标"**：≤ 25 MB、≤ 0.8 s（P50）、≤ 30 MB、单进程无守护进程，全部是目标值，不是实测成绩。

## 设计说明

- **配色**：深色夜间主题为主（`#0D1013` 底），单一强调色琥珀 `#F5A524` 承载所有交互；语义色只有成功 / 警告 / 危险三种，且只在语义处出现。
- **层级**：卡片 12px 圆角，用 1px 边框 + 背景色差分层，全站只有一处极淡阴影（Hero 面板）。
- **字体**：系统无衬线栈，无 webfont；数字用 `font-variant-numeric: tabular-nums`。
- **动效**：只有 120–180 ms 的 ease-out，`prefers-reduced-motion: reduce` 下全部压到 0.01ms。
- **可访问性**：跳转链接、完整键盘导航、始终可见的 2px 焦点环、表格带 caption、`role="region"` 的可滚动区、对比度全部 ≥ 5.8:1（AA）。

## 部署

把 `.output/public/` 整个目录部署到任意静态托管即可。若平台支持 `_headers`（Cloudflare Pages / Netlify 等），会自动带上 CSP、`X-Content-Type-Options`、`Referrer-Policy` 等响应头。

`<meta>` 里的 CSP 只放宽了 `script-src 'unsafe-inline'`（Nuxt 需要一小段内联 payload 脚本），真正的第三方脚本防线是构建期的产物扫描。
