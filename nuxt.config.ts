// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-26',

  // 纯静态站：`nuxt generate` 产出预渲染 HTML，不需要任何服务端运行时。
  ssr: true,

  // 零依赖原则：不装任何 UI / 字体 / 统计模块。字体走系统字体栈（见 tokens.css）。
  modules: [],

  devtools: { enabled: false },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'color-scheme', content: 'dark light' },
        // 零遥测的浏览器侧兜底：只允许本站脚本与本站资源。
        // 说明：
        // - 不能写 script-src 'self' 就完事，Nuxt 会注入一小段内联的 payload 脚本，
        //   写死 'self' 会把它拦掉、导致水合失败；这里放开 'unsafe-inline' 只对内联脚本，
        //   真正的护栏是"构建期扫描产物里没有任何外部 <script src>"（scripts/zero-telemetry-check.mjs）。
        // - frame-ancestors 通过 <meta> 传递会被浏览器忽略，因此不写进这里，见 public/_headers。
        {
          'http-equiv': 'Content-Security-Policy',
          content:
            "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'none'; base-uri 'self'",
        },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  css: ['~/assets/css/tokens.css', '~/assets/css/base.css', '~/assets/css/components.css'],

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: false,
      routes: ['/', '/404.html'],
    },
  },

  // 不做任何远程字体 / 图标模块，也不启用 Nuxt 的任何统计能力。
  telemetry: false,
})