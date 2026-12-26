<template>
  <div class="error-page">
    <SiteHeader />
    <main class="error-page__main">
      <div class="shell error-page__inner">
        <p class="error-page__code num">{{ statusCode }}</p>
        <h1 class="error-page__title">这个地址不存在</h1>
        <p class="error-page__lead">可能是链接过期，或者拼错了。回首页重新开始就行。</p>
        <p class="error-page__actions">
          <NuxtLink class="btn btn--primary" to="/">回到首页</NuxtLink>
        </p>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const statusCode = computed(() => props.error?.statusCode ?? 404)

useHead({ title: '页面不存在 — LCL' })
</script>

<style scoped>
.error-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.error-page__main {
  flex: 1;
  display: grid;
  place-items: center;
  padding-block: var(--space-9);
}

.error-page__inner {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
}

.error-page__code {
  color: var(--accent);
  font-family: var(--font-sans);
  font-size: clamp(3rem, 2rem + 6vw, 5.5rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
}

.error-page__title {
  font-size: clamp(1.5rem, 1.2rem + 1vw, 2rem);
}

.error-page__lead {
  max-width: 44ch;
  color: var(--text-secondary);
}
</style>
