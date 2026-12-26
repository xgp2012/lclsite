<template>
  <div class="page">
    <SiteHeader />

    <main id="main" tabindex="-1">
      <SectionsHeroSection />
      <SectionsPillarsSection />
      <SectionsSandboxSection />
      <SectionsTargetsSection />
      <SectionsBoundarySection />
      <SectionsFaqSection />
    </main>

    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import { SITE } from '~/utils/site'

useSeoMeta({
  title: SITE.title,
  description: SITE.description,
  ogType: 'website',
  ogSiteName: SITE.fullName,
  ogLocale: 'zh_CN',
  ogTitle: SITE.title,
  ogDescription: SITE.description,
  ogUrl: SITE.url,
  twitterCard: 'summary',
  twitterTitle: SITE.title,
  twitterDescription: SITE.description,
  robots: 'index, follow',
})

useHead({
  link: [
    { rel: 'canonical', href: SITE.url },
    { rel: 'alternate', hreflang: 'zh-CN', href: SITE.url },
  ],
  // 结构化数据：只写可核实的字段，不加评分 / 评价这类无法证实的属性。
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: SITE.fullName,
        alternateName: SITE.name,
        applicationCategory: 'GameApplication',
        operatingSystem: 'Windows 10, Windows 11',
        inLanguage: 'zh-CN',
        description: SITE.description,
        license: 'https://opensource.org/license/mit',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
        url: SITE.url,
      }),
    },
  ],
})
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}

main:focus {
  outline: none;
}
</style>
