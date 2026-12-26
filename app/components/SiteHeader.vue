<template>
  <header class="topbar">
    <a class="skip-link" href="#main">{{ t.skipLink }}</a>
    <div class="shell topbar__inner">
      <a class="brand" href="#top" aria-label="回到页面顶部">
        <svg class="brand__mark" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
          <rect x="1" y="1" width="26" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" />
          <path d="M9.5 8v12h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
        </svg>
        <span class="brand__name">LCL</span>
        <span class="brand__sub">Light Craft Launcher</span>
      </a>

      <div class="topbar__right">
        <nav class="topbar__nav" :aria-label="t.nav.label">
          <a v-for="item in t.nav.items" :key="item.href" class="nav-link" :href="item.href">{{ item.label }}</a>
        </nav>
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { currentLocale } from '~/locales'

const t = currentLocale
</script>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--bg-base);
  border-bottom: 1px solid var(--line-faint);
}

@supports (backdrop-filter: blur(8px)) {
  .topbar {
    background: color-mix(in srgb, var(--bg-base) 88%, transparent);
    backdrop-filter: blur(10px);
  }
}

.topbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  min-height: 60px;
}

.topbar__right {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding-block: var(--space-1);
  color: var(--text-primary);
}

.brand__mark {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--accent);
}

.brand__name {
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.brand__sub {
  color: var(--text-muted);
  font-size: 0.8125rem;
}

.topbar__nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-5);
}

.nav-link {
  padding-block: var(--space-1);
  border-bottom: 1px solid transparent;
  color: var(--text-secondary);
  font-size: 0.9rem;
  transition: color var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out);
}

.nav-link:hover {
  border-bottom-color: var(--line-strong);
  color: var(--text-primary);
}

@media (max-width: 960px) {
  .brand__sub {
    display: none;
  }

  .topbar__nav {
    gap: var(--space-4);
  }
}

@media (max-width: 760px) {
  .topbar__nav {
    display: none;
  }
}
</style>

