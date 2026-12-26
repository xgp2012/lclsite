<template>
  <button
    type="button"
    class="toggle"
    :aria-label="`主题：${labels[theme]}，点击切换`"
    :title="`主题：${labels[theme]}`"
    @click="cycle"
  >
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5" />
      <path d="M10 3.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
    </svg>
    <span class="sr-only">{{ t.theme.label }}</span>
  </button>
</template>

<script setup lang="ts">
import { currentLocale } from '~/locales'

const t = currentLocale
// 深色为主、浅色可切（plan.md §9.2）。默认跟随系统，切换结果存 localStorage，
// 不用 cookie、不发任何请求。
type Theme = 'auto' | 'dark' | 'light'

const STORAGE_KEY = 'lcl-theme'
const order: Theme[] = ['auto', 'dark', 'light']
const labels: Record<Theme, string> = { auto: t.theme.auto, dark: t.theme.dark, light: t.theme.light }

const theme = ref<Theme>('auto')

function apply(next: Theme) {
  theme.value = next
  const root = document.documentElement
  if (next === 'auto') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', next)
  try {
    if (next === 'auto') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* 存储被禁用时静默降级 */
  }
}

function cycle() {
  const index = order.indexOf(theme.value)
  apply(order[(index + 1) % order.length] ?? 'auto')
}

onMounted(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Theme | null
    if (saved && order.includes(saved)) apply(saved)
  } catch {
    /* 忽略 */
  }
})
</script>

<style scoped>
.toggle {
  display: inline-grid;
  place-items: center;
  width: 34px;
  height: 34px;
  padding: 0;
  background: transparent;
  border: 1px solid var(--line);
  border-radius: var(--radius-control);
  color: var(--text-secondary);
  cursor: pointer;
  transition: color var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out);
}

.toggle:hover {
  border-color: var(--line-strong);
  color: var(--accent);
}

.toggle svg {
  width: 17px;
  height: 17px;
}
</style>
