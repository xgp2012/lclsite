/**
 * 文案结构预留（i18n）。
 *
 * v1 只出简体中文（plan.md §2.5 第 4 条：i18n 架构预留，v1 不堆机翻）。
 * 这里定义的是**与语言相关的骨架**：导航、CTA、主题切换等全局字符串。
 * 不引入任何 i18n 运行时依赖，也不在页面上暴露未翻译的占位语言。
 * 将来加语言时，复制一份同构对象并在 registry 里注册即可。
 */

export interface LocaleBundle {
  locale: string
  htmlLang: string
  nav: {
    label: string
    items: { href: string; label: string }[]
  }
  cta: {
    download: string
    downloadPending: string
    secondary: string
  }
  theme: {
    label: string
    auto: string
    dark: string
    light: string
    switchTo: string
  }
  skipLink: string
  shortfallsTitle: string
  shortfallsHint: string
  shortfallsCaption: string
  shortfallsHead: [string, string, string]
}

export const zhCN: LocaleBundle = {
  locale: 'zh-CN',
  htmlLang: 'zh-CN',
  nav: {
    label: '页面导航',
    items: [
      { href: '#pillars', label: '核心取向' },
      { href: '#sandbox', label: '三档沙盒' },
      { href: '#targets', label: '目标' },
      { href: '#boundary', label: '安全边界' },
      { href: '#faq', label: '常见问题' },
    ],
  },
  cta: {
    download: '下载 LCL',
    downloadPending: '下载暂未开放',
    secondary: '它能挡住什么',
  },
  theme: {
    label: '主题',
    auto: '跟随系统',
    dark: '夜间',
    light: '日间',
    switchTo: '切换主题',
  },
  skipLink: '跳到主要内容',
  shortfallsTitle: '我们没做的事，一共八条',
  shortfallsHint: '展开速查表',
  shortfallsCaption: '自述短板速查表',
  shortfallsHead: ['短板', '影响谁', '我们的应对'],
}

/** 语言注册表：v1 只注册 zh-CN。 */
export const localeRegistry: Record<string, LocaleBundle> = {
  'zh-CN': zhCN,
}

export const currentLocale: LocaleBundle = zhCN
