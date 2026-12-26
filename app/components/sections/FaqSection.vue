<template>
  <section id="faq" class="section anchor-target">
    <div class="shell">
      <header class="section__head">
        <h2 class="section__title">常见问题</h2>
        <p class="section__lead">
          这里没有"我们正在努力"式的答案。能不能做、做不做，直接写清楚。
        </p>
      </header>

      <div class="faq">
        <details v-for="item in faq" :key="item.id" class="faq__item">
          <summary class="faq__q">
            <span>{{ item.question }}</span>
            <span class="faq__icon" aria-hidden="true"></span>
          </summary>
          <p class="faq__a">{{ item.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { faq } from '~/data/content'
</script>

<style scoped>
.faq {
  max-width: 62rem;
  border-top: 1px solid var(--line);
}

.faq__item {
  border-bottom: 1px solid var(--line-faint);
}

.faq__q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-4) 0;
  color: var(--text-primary);
  font-size: 1.0625rem;
  font-weight: 600;
  cursor: pointer;
  list-style: none;
  transition: color var(--dur) var(--ease-out);
}

.faq__q::-webkit-details-marker {
  display: none;
}

.faq__q:hover {
  color: var(--accent);
}

.faq__icon {
  position: relative;
  flex: none;
  width: 14px;
  height: 14px;
}

.faq__icon::before,
.faq__icon::after {
  content: '';
  position: absolute;
  top: calc(50% - 0.75px);
  left: 0;
  width: 14px;
  height: 1.5px;
  background: currentColor;
  transition: transform var(--dur) var(--ease-out), opacity var(--dur) var(--ease-out);
}

.faq__icon::after {
  transform: rotate(90deg);
}

.faq__item[open] .faq__icon::after {
  transform: rotate(0deg);
  opacity: 0;
}

.faq__a {
  max-width: 74ch;
  padding: 0 var(--space-6) var(--space-5) 0;
  color: var(--text-secondary);
  font-size: 0.9375rem;
  line-height: 1.8;
}

@media (max-width: 640px) {
  .faq__a {
    padding-right: 0;
  }
}
</style>
