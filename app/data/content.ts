/**
 * 站点自己的补充说明（plan.md §2.4 / §2.5 的原文在 app/data/spec.ts，不要混进来）。
 * 这里写的是页面上的说明性文字，不承担"原样落地"的义务。
 */

export interface Pillar {
  id: string
  title: string
  /** docs/website-copy-rules.md §三 规定的表述 */
  paraphrase: string
  detail: string[]
}

export const pillars: Pillar[] = [
  {
    id: 'least-privilege',
    title: '默认最小权限',
    paraphrase: '受限令牌 + 作业对象 + 独立数据根 + 环境变量白名单。',
    detail: [
      '游戏进程默认拿不到管理员组，也不能无节制拉起子进程。',
      '可写路径只有实例私有目录，APPDATA 与 TEMP 被重定向进去。',
      '通过 _JAVA_OPTIONS、JAVA_TOOL_OPTIONS、CLASSPATH 注入参数的路子被白名单堵死。',
      '这只是标准档的上限：它限制写入与进程权限，不保证读隔离。',
    ],
  },
  {
    id: 'zero-telemetry',
    title: '零遥测',
    paraphrase: '不采集、不自动上报、不为"改进产品"留任何后门统计。',
    detail: [
      '没有使用统计，没有"匿名改进计划"，也没有会自动发出去的崩溃报告。',
      '兼容性问题只写到本地文件。',
      '崩溃报告只落在本地，由你自己复制、自己决定发给谁。',
      '这个官网没有统计脚本、没有广告或分析 SDK、没有在线字体 CDN、没有任何第三方请求。',
    ],
  },
  {
    id: 'offline-first',
    title: '离线优先',
    paraphrase: '断网状态下，新建离线实例并启动必须能成功。',
    detail: [
      '断网时新建离线实例并启动必须成功，这是 v1 的验收项，不是"尽量"。',
      '没有 Java 时也可以预先放好运行时包，不强制联网下载。',
      '下载源只由你改：程序可以提示，但不会静默改写你的选择。',
    ],
  },
]

export interface SandboxTier {
  id: 'off' | 'standard' | 'strict'
  name: string
  scope: string
  mechanism: string
  can: string
  cannot: string
  compatibility: string
  compatibilityNote: string
  note: string
}

/** plan.md §5.2 三档模型（保留机制与兼容性口径，口径措辞贴近原文）。 */
export const sandboxTiers: SandboxTier[] = [
  {
    id: 'off',
    name: '关闭档',
    scope: '实例级可选',
    mechanism: '常规 CreateProcessW，直接以当前用户身份启动游戏。',
    can: '兼容性最高：需要内核级驱动的反作弊、需要对外监听的 Mod 都按原样运行。',
    cannot: '不收敛任何权限，游戏进程拿到当前账户的全部读写与网络能力。',
    compatibility: '全部可通过',
    compatibilityNote: '没有额外限制',
    note: '对拿不准的整合包，这是最后的退路。选它意味着你放弃沙盒带来的全部收敛。',
  },
  {
    id: 'standard',
    name: '标准档',
    scope: '默认档',
    mechanism:
      '受限令牌（剥除管理组与高完整性）＋ 作业对象（KILL_ON_JOB_CLOSE、可选内存/进程数上限）＋ 工作目录与 APPDATA/TEMP/HOME 重定向到实例私有目录 ＋ 环境变量白名单化。',
    can: '挡住以管理员身份运行、无节制拉起子进程、写入其他实例或系统目录、通过环境变量注入 JVM 参数、把配置散落到 %APPDATA% 各处。',
    cannot:
      '文件系统层面只能"限制写入"，不能"禁止读取"：桌面/文档/浏览器配置对游戏进程仍然可读。读隔离只有严格档能保证。',
    compatibility: '≥ 98%',
    compatibilityNote: 'Mod 正常加载、主流环境无感（目标值）',
    note: '标准档 = 防误伤与降权限。它不是"真隔离"，任何时候都不要把它说成真隔离。',
  },
  {
    id: 'strict',
    name: '严格档',
    scope: '需手动开启 · 二次确认 · 失败可一键回退',
    mechanism:
      '标准档 ＋ AppContainer（CreateAppContainerProfile）＋ 显式放行 CAPS 与 box:* ACL 白名单 ＋ 网络默认拒绝（按需放行回环与游戏端口）＋ 子进程创建限制。',
    can: '在标准档之上额外挡住：读取桌面/文档/浏览器数据、无授权联网、创建子进程。',
    cannot:
      '会误杀部分 Mod：需要对外监听的 Mod、内置更新器、注入型 Mod、部分反作弊。内核/驱动层代码与 JVM 进程内已加载代码的后续行为仍然挡不住。',
    compatibility: '会误杀部分 Mod',
    compatibilityNote: '按 Mod 逐个放行，失败可一键回退',
    note: '严格档 = 真隔离。代价是兼容性，所以它默认关着，并且每次开启都要二次确认。',
  },
]

/** 逐项能力对比（表格用）。 */
export const sandboxMatrix = [
  { label: '游戏进程以管理员身份运行', off: false, standard: true, strict: true },
  { label: '无节制拉起子进程', off: false, standard: true, strict: true },
  { label: '写入其他实例或系统目录', off: false, standard: true, strict: true },
  { label: '通过环境变量注入任意 JVM 参数', off: false, standard: true, strict: true },
  { label: '把配置散落到 %APPDATA% 各处', off: false, standard: true, strict: true },
  { label: '读取桌面/文档/浏览器数据', off: false, standard: false, strict: true },
  { label: '无授权联网', off: false, standard: false, strict: true },
  { label: '创建子进程（完全禁止）', off: false, standard: false, strict: true },
  { label: '会误杀部分 Mod', off: false, standard: false, strict: true, caveat: true },
] as const

/** plan.md §1.3 / §16：体积与性能目标。全部是目标，不是已达成的事实。 */
export const numericTargets = [
  {
    key: 'package',
    value: '≤ 25 MB',
    label: '安装包体积',
    note: '单个 exe。v1 不做增量更新，所以不设"增量包 ≤ 8 MB"这道门槛。',
  },
  {
    key: 'cold',
    value: '≤ 0.8 s',
    label: '冷启动到可交互 · P50',
    note: 'P95 ≤ 1.2 s。口径是进程创建 → 首页首帧 + 可点击，机型为 Windows 10 x64 / NVMe / 4 核以上。',
  },
  {
    key: 'tray',
    value: '≤ 30 MB',
    label: '托盘驻留内存',
    note: '游戏运行中、主窗口关闭后驻留托盘的 RSS。',
  },
  {
    key: 'process',
    value: '单进程',
    label: '无守护进程',
    note: '不常驻守护进程，也不内嵌 WebView。',
  },
] as const

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const faq: FaqItem[] = [
  {
    id: 'java',
    question: '需要自己先装 Java 吗？',
    answer:
      '不需要。LCL 自带或自动获取 Java 运行时，你不用手动配置 JAVA_HOME，也不用先在系统里装一个 JDK。已经装好的系统 Java 也可以复用，但 LCL 管理的运行时优先级更高，界面上会标出当前用的是哪一个。完全离线时，你可以预先放好运行时包，不强制联网下载。',
  },
  {
    id: 'platform',
    question: '支持 Linux / macOS 吗？',
    answer:
      'v1 明确不支持，只做 Windows 10 / 11（x64、arm64），也不承诺时间表。用平台覆盖换沙盒深度是设计阶段就定下的取舍，这一条写在短板表里，不打算掩饰。',
  },
  {
    id: 'telemetry',
    question: '会收集我的数据吗？',
    answer:
      '不采集、不上报、不写任何统计。没有使用统计、没有自动发送的崩溃上报、也没有为"改进产品"预留的后门统计。兼容性问题只写本地文件；崩溃报告留在本地，等你手动复制。',
  },
  {
    id: 'strict-mod',
    question: '严格档会不会影响我的 Mod？',
    answer:
      '有可能，而且这是已知代价。严格档默认拒绝网络、限制子进程，会误杀需要对外监听的 Mod、自带更新器的 Mod、注入型 Mod，以及部分反作弊。所以它默认不开、开启要二次确认，失败可以一键回退到标准档并保留诊断信息。JVM 进程内已经加载的 Mod 代码，启动器拦不住它的后续行为，这是进程内运行的固有限制。',
  },
  {
    id: 'switch',
    question: '怎么切换沙盒档位？',
    answer:
      '全局默认档位在"设置 → 沙盒"里设定，新建实例继承它；单个实例可以单独覆盖，覆盖后实例卡上常显角标。任何档位变更（包括从严格降为标准）都要二次确认，确认框会写清楚这次变更会失去哪些防护。某一步失败会记录结构化诊断，并给出"本实例改用关闭档"的一键操作。',
  },
  {
    id: 'auto-update',
    question: '为什么不自动更新？',
    answer:
      'v1 不做自动更新，也不会在你不知情时替换文件。自动更新意味着启动器要常驻后台、要在你不注意的时候改写自己的二进制，这和"无守护进程""不静默改用户选择"两条都冲突。LCL 只做版本提示，下载仍然由你在下载页完成。',
  },
  {
    id: 'anticheat',
    question: '带反作弊的服务器还能玩吗？沙盒算绕过反作弊吗？',
    answer:
      '沙盒不等于反作弊旁路，也不构成对服务器的任何承诺。部分带内核级驱动的反作弊会主动阻断沙盒内进程，v1 无法绕开，只能提示你改用关闭档，风险由你自行承担。这不是用来规避检测的功能，也不是为此设计的。',
  },
  {
    id: 'release',
    question: '现在能下载吗？',
    answer:
      '暂时不能。下载入口目前是占位常量，页面上明确标着"下载暂未开放"，不会跳到一个不存在的地址。正式发布后这里会给出绿色版与安装器的下载地址和 SHA-256 校验值。',
  },
]
