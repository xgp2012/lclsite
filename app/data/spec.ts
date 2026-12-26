/**
 * ⚠️ 原样文案文件（不要改这里的引号内文字）
 *
 * `securityBoundary` 与 `shortfalls` 逐字来自
 *   - plan.md §2.4「诚实的安全边界声明」
 *   - plan.md §2.5「自述短板速查表」
 * 并按 docs/website-copy-rules.md §一 的要求"原样落地"。
 * 任何改动都会被 `scripts/spec-check.mjs`（`pnpm verify`）判为失败。
 *
 * 唯一的形式化差异：原文用 Markdown 反引号包住的 `%APPDATA%`，在这里用 `code: true`
 * 标出来，渲染成 <code>%APPDATA%</code>；文字本身一个字都没动。
 */

/** plan.md §2.4 原文 */
export const securityBoundary = {
  lead: 'LCL 的沙盒目标是**限制意外与过宽权限**，而不是对抗专门针对本启动器的攻击。不同档位的实际防护能力不同（见 §5.2），宣传时必须写清档位。',
  groups: [
    {
      id: 'standard',
      tone: 'can',
      label: '标准档（默认）能挡住',
      items: [
        { text: '游戏进程以管理员身份运行' },
        { text: '无节制拉起子进程' },
        { text: '写入其他实例或系统目录' },
        { text: '通过环境变量注入任意 JVM 参数' },
        { text: '把配置散落到 %APPDATA% 各处', code: '%APPDATA%' },
      ],
    },
    {
      id: 'strict',
      tone: 'can',
      label: '严格档（需手动开启）额外能挡住',
      items: [{ text: '读取桌面/文档/浏览器数据' }, { text: '无授权联网' }, { text: '创建子进程' }],
    },
    {
      id: 'neither',
      tone: 'cannot',
      label: '两者都挡不住',
      items: [
        { text: '内核/驱动层恶意代码' },
        { text: '用户主动白名单授权的路径与 Mod' },
        { text: 'JVM 进程内已加载代码的后续行为' },
        { text: '以及被反作弊驱动主动放行的进程' },
      ],
    },
  ],
  disclaimer: '沙盒不等于反作弊旁路，也不构成对服务器的任何承诺。',
} as const

/** plan.md §2.5 原文，八条，一条不少。 */
export const shortfalls = [
  { shortfall: '没有 Mod / 整合包市场', who: '习惯"一站式"的玩家', response: '只做识别与本地打开；不假装有' },
  { shortfall: '没有 Linux / macOS', who: '跨平台用户', response: '明确不支持，不承诺时间表' },
  { shortfall: '没有网页界面', who: '想看富内容（Mod 介绍页、视频）的人', response: '提供"在系统浏览器打开"链接' },
  { shortfall: '只有简体中文', who: '非中文用户', response: 'i18n 架构预留，v1 不堆机翻' },
  { shortfall: '不保证读隔离（标准档）', who: '期待"绝对安全"的用户', response: '在 UI 上把档位与边界写清楚，不夸大' },
  { shortfall: '严格档可能误杀 Mod', who: '重度整合包玩家', response: '一键回退 + 失败诊断' },
  { shortfall: '报错知识库为零', who: '新手', response: '崩溃报告 + 结构化诊断 + 社区共建的措辞模板' },
  { shortfall: '无自动更新', who: '期待一键升级的用户', response: '版本提示 + 下载页链接' },
] as const
