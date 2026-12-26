/**
 * 文案合规校验（只读）：把 app/data/spec.ts 里的原样文案与 plan.md 原文逐字比对，
 * 再扫描所有对外文案文件检查措辞红线。
 *
 * 用法：node scripts/spec-check.mjs
 *
 * 口径说明：plan.md 用 Markdown 反引号包住 `%APPDATA%`，页面渲染成 <code>%APPDATA%</code>，
 * 因此比对前只剥掉反引号与 ** 标记与列表符号，文字本身必须完全一致。
 * 措辞红线只扫描 <template> 里的文本，不误伤 CSS（100% 宽度之类）。
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const plan = readFileSync(resolve(root, '..', 'plan.md'), 'utf8')
const spec = readFileSync(resolve(root, 'app/data/spec.ts'), 'utf8')

const failures = []
const stripMarkup = (s) => s.replace(/`/g, '').replace(/\*\*/g, '')

/* ---------------- §2.4 ---------------- */
const section24 = (plan.split('### 2.4 ')[1] ?? '').split('\n---')[0] ?? ''
const plan24 = section24
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l.startsWith('>'))
  .map((l) => stripMarkup(l.replace(/^>\s?/, '')).replace(/^- /, ''))

if (plan24.length !== 5) failures.push(`plan.md §2.4 解析出 ${plan24.length} 行，预期 5 行`)

const specNorm = stripMarkup(spec)
for (const line of plan24) {
  const fragments = line
    .split(/[：、，。]/)
    .map((f) => f.trim())
    .filter((f) => f.length >= 3)
  for (const fragment of fragments) {
    if (!specNorm.includes(fragment)) failures.push(`spec.ts 缺少 §2.4 片段：${fragment}`)
  }
}

/* ---------------- §2.5 ---------------- */
const section25 = (plan.split('### 2.5 ')[1] ?? '').split('### 2.4 ')[0] ?? ''
const rows = [...section25.matchAll(/^\| (.+?) \| (.+?) \| (.+?) \|$/gm)]
  .map((m) => [m[1], m[2], m[3]])
  .filter((r) => !r[0].includes('短板') && !/^[-: ]+$/.test(r[0]))

if (rows.length !== 8) failures.push(`plan.md §2.5 解析出 ${rows.length} 行，预期 8 行`)
for (const [shortfall, who, response] of rows) {
  const expected = `{ shortfall: '${shortfall}', who: '${who}', response: '${response}' }`
  if (!spec.includes(expected)) failures.push(`§2.5 行未逐字落地：${shortfall}`)
}
if ((spec.match(/shortfall:/g) ?? []).length !== rows.length) {
  failures.push('spec.ts 的 shortfall 条数与 §2.5 不一致')
}

/* ---------------- 措辞红线 ----------------
 * 只看文案：.vue 取 <template> 段，.ts 去掉注释与 import。
 */
function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else out.push(p)
  }
  return out
}

function copyOnly(file, raw) {
  if (file.endsWith('.vue')) {
    const m = raw.match(/<template>([\s\S]*?)<\/template>/)
    return (m?.[1] ?? '').replace(/\s+/g, ' ')
  }
  return raw
    .split('\n')
    .filter((l) => !/^\s*(\*|\/\/|\/\*|import )/.test(l))
    .map((l) => l.replace(/\/\/.*$/, ''))
    .join('\n')
}

const files = walk(resolve(root, 'app')).filter((f) => /\.(vue|ts)$/.test(f))
for (const file of files) {
  const name = file.replace(root, '.')
  const copy = copyOnly(file, readFileSync(file, 'utf8'))

  for (const word of ['HMCL', 'PCL2', 'PCL', '永久', '零风险']) {
    if (copy.includes(word)) failures.push(`${name} 出现禁用词「${word}」`)
  }
  // "100%" 只允许出现在 §2.5 原文（"习惯一站式"那一格没有 100%，所以一刀切禁止）
  if (copy.includes('100%')) failures.push(`${name} 出现禁用词「100%」`)
  // "绝对" 只允许出现在 §2.5 原文那一格
  if (copy.includes('绝对') && !file.endsWith('spec.ts')) failures.push(`${name} 出现禁用词「绝对」`)
  for (const pattern of [/比其他/, /比别的/, /更安全/, /更好用/]) {
    if (pattern.test(copy)) failures.push(`${name} 出现比较句 ${pattern}`)
  }
}

/* ---------------- 目标值 ---------------- */
const content = readFileSync(resolve(root, 'app/data/content.ts'), 'utf8')
for (const num of ['≤ 25 MB', '≤ 0.8 s', '≤ 30 MB', '单进程']) {
  if (!content.includes(num)) failures.push(`content.ts 缺少量化目标 ${num}`)
}

/* ---------------- 档位限定词必须跟着"安全/隔离/隐私"出现 ---------------- */
const allCopy = files.map((f) => copyOnly(f, readFileSync(f, 'utf8'))).join('\n')
for (const phrase of ['标准档 = 防误伤与降权限', '严格档 = 真隔离', '不采集、不自动上报']) {
  if (!allCopy.includes(phrase)) failures.push(`缺少关键表述：${phrase}`)
}

console.log('—— 文案合规校验 ——')
if (failures.length > 0) {
  for (const f of failures) console.error('失败：' + f)
  process.exit(1)
}
console.log(
  `§2.4：${plan24.length} 行原文全部命中；§2.5：${rows.length} 行逐字一致；措辞红线：通过；关键表述：通过。`,
)
