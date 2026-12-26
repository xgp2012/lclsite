/**
 * 站点级常量与占位地址（集中在这里，替换时只改本文件）。
 *
 * 这里有意区分"站点标识"与"文案"：文案在 app/locales/ 与各组件里，
 * 与语言相关的结构集中在 locales，与语言无关的标识留在这里。
 *
 * 声明"目标"：版本号、下载地址都是占位值。页面不会把它们渲染成可点击的真实下载链接，
 * 也不会伪造任何 GitHub Release 地址。
 */

export const SITE = {
  name: 'LCL',
  fullName: 'Light Craft Launcher',
  /** 站点地址占位（canonical / og:url） */
  url: 'https://lcl.example/',
  /** 版本号占位：正式发布前替换 */
  version: '0.0.0-dev',
  platform: 'Windows 10 / 11（x64、arm64）',
  license: 'MIT / Apache-2.0',
  title: 'LCL — 默认把游戏关进沙盒的 Windows Minecraft 启动器',
  description:
    'LCL（Light Craft Launcher）是 Windows 上的 Minecraft Java 版启动器：默认最小权限的沙盒、零遥测、离线优先。页面上的体积与速度数字均为目标值。',
} as const

export interface DownloadTarget {
  /** 是否已经可以下载；false 时页面渲染成不可点击的"下载暂未开放"。 */
  ready: boolean
  label: string
  /** 占位地址，ready 为 true 后替换成真实地址 */
  href: string
  meta: string
}

/**
 * 下载入口（占位）。
 * TODO(release): 发布后把 ready 改成 true，并填入真实地址与校验值地址。
 */
export const DOWNLOAD = {
  ready: false,
  portable: {
    ready: false,
    label: '绿色版（免安装）',
    href: '#download-portable-placeholder',
    meta: '占位 · 体积目标 ≤ 25 MB',
  } satisfies DownloadTarget,
  installer: {
    ready: false,
    label: '安装器',
    href: '#download-installer-placeholder',
    meta: '占位 · 与绿色版同源',
  } satisfies DownloadTarget,
  checksums: {
    ready: false,
    label: 'SHA-256 校验值',
    href: '#checksums-placeholder',
    meta: '占位',
  } satisfies DownloadTarget,
  /** 仓库地址占位（页脚"源码仓库"不可点击，避免伪造链接） */
  repository: '#repository-placeholder',
} as const
