/**
 * 零遥测 / 零第三方 的构建期守卫（`pnpm verify` 或 `pnpm verify:telemetry` 手动运行）。
 *
 * 检查两件事：
 *   1. 产物 HTML/CSS 里没有会**发起请求**的外部资源
 *      （<script src>、<link href>、<img src>、@import、url()）；
 *      canonical / og:url 这类纯文本元信息不算请求，单独放行。
 *   2. 源码里没有统计、分析、广告 SDK，也没有在线字体 CDN。
 *
 * 用法：node scripts/zero-telemetry-check.mjs
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, relative, extname } from 'node:path'

const PUBLIC_DIR = '.output/public'
const SOURCE_DIRS = ['app', 'nuxt.config.ts', 'package.json']

const problems = []

function walk(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    if (statSync(path).isDirectory()) walk(path, out)
    else out.push(path)
  }
  return out
}

/* ---------------- 1. 产物里不得有外部资源请求 ---------------- */
const files = walk(PUBLIC_DIR)
if (files.length === 0) {
  console.error(`[zero-telemetry] 找不到 ${PUBLIC_DIR} 下的产物，请先构建。`)
  process.exit(1)
}

const externalTag = [
  { name: '<script src>', re: /<script[^>]+src=["'](?:https?:)?\/\//gi },
  { name: '<link href>', re: /<link[^>]+href=["'](?:https?:)?\/\//gi },
  { name: '<img src>', re: /<img[^>]+src=["'](?:https?:)?\/\//gi },
  { name: '@import', re: /@import\s+(?:url\()?["']?(?:https?:)?\/\//gi },
  { name: 'url()', re: /url\(\s*["']?(?:https?:)?\/\//gi },
]

// 这些 link rel 只是元信息，不会发起请求
// 注意：这里不用 g 标志——带 g 的正则在 .test() 之间会残留 lastIndex，导致漏判。
const META_ONLY_REL = /rel=["'](?:canonical|alternate|author|license|me)["']/i

for (const file of files.filter((f) => ['.html', '.css', '.svg'].includes(extname(f)))) {
  const text = readFileSync(file, 'utf8')
  for (const { name, re } of externalTag) {
    const hits = [...text.matchAll(re)].filter((m) => {
      if (name !== '<link href>') return true
      const tagStart = text.lastIndexOf('<link', m.index)
      const tag = text.slice(tagStart, m.index + m[0].length)
      return !META_ONLY_REL.test(tag)
    })
    for (const hit of hits) problems.push(`${relative(PUBLIC_DIR, file)} → 外部资源 ${name}：${hit[0].slice(0, 60)}`)
  }
}

/* ---------------- 2. 源码里不得有统计 / 广告 SDK / 字体 CDN ---------------- */
const banned = [
  'google-analytics',
  'googletagmanager',
  'analytics.js',
  'plausible',
  'umami',
  'matomo',
  'hotjar',
  'clarity.ms',
  'posthog',
  'mixpanel',
  'segment.io',
  'sentry.io',
  'sentry-sdk',
  'adsbygoogle',
  'googlesyndication',
  'fonts.googleapis',
  'fonts.gstatic',
  'use.typekit',
  'cdn.jsdelivr',
  'unpkg.com',
  'cdnjs.cloudflare.com',
]

const sourceFiles = SOURCE_DIRS.flatMap((dir) => {
  if (!existsSync(dir)) return []
  return statSync(dir).isDirectory() ? walk(dir) : [dir]
}).filter((f) => ['.vue', '.ts', '.js', '.mjs', '.css', '.json', '.html'].includes(extname(f)))

for (const file of sourceFiles) {
  const text = readFileSync(file, 'utf8').toLowerCase()
  for (const word of banned) {
    if (text.includes(word)) problems.push(`${file} → 出现禁用依赖/域名：${word}`)
  }
}

if (problems.length > 0) {
  console.error('[zero-telemetry] 检测到外部引用或统计 SDK：')
  for (const p of [...new Set(problems)]) console.error('  - ' + p)
  process.exit(1)
}

console.log(
  `[zero-telemetry] 通过：扫描 ${files.length} 个产物文件（无外部资源请求）、${sourceFiles.length} 个源码文件（无统计/广告 SDK 与字体 CDN）。`,
)
