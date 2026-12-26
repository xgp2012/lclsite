<template>
  <section id="targets" class="section anchor-target">
    <div class="shell">
      <header class="section__head">
        <h2 class="section__title">体积与速度的目标值</h2>
        <p class="section__lead">
          下面每一个数字都是 v1.0 的目标，不是已经测出来的成绩。在目标机型上实测之前，它们只代表设计天花板。
        </p>
      </header>

      <ul class="targets">
        <li v-for="target in numericTargets" :key="target.key" class="target">
          <p class="target__value num">{{ target.value }}</p>
          <p class="target__label">
            <span>{{ target.label }}</span>
            <span class="tag tag--target">目标</span>
          </p>
          <p class="target__note">{{ target.note }}</p>
        </li>
      </ul>

      <p class="footnote">
        <span class="tag tag--quiet">口径</span>
        目标指计划里写明的验收基线，发布前由内置基准与产物实测核对；达不到就改实现，不改口径。
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { numericTargets } from '~/data/content'
</script>

<style scoped>
.targets {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;
  background: var(--bg-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
}

/* 四格之间只用 1px 分隔线，不做四张独立卡片 */
.target {
  display: grid;
  align-content: start;
  gap: var(--space-2);
  padding: var(--space-5);
  border-right: 1px solid var(--line-faint);
}

.target:last-child {
  border-right: 0;
}

.target__value {
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: clamp(1.85rem, 1.4rem + 1.4vw, 2.4rem);
  font-weight: 650;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.target__label {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  color: var(--text-secondary);
  font-size: 0.9375rem;
}

.target__note {
  color: var(--text-muted);
  font-size: 0.8125rem;
  line-height: 1.65;
}

.footnote {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2);
  margin-top: var(--space-4);
  color: var(--text-muted);
  font-size: 0.875rem;
}

@media (max-width: 980px) {
  .targets {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .target:nth-child(2n) {
    border-right: 0;
  }

  .target:nth-child(-n + 2) {
    border-bottom: 1px solid var(--line-faint);
  }
}

@media (max-width: 560px) {
  .targets {
    grid-template-columns: minmax(0, 1fr);
  }

  .target {
    border-right: 0;
    border-bottom: 1px solid var(--line-faint);
  }

  .target:last-child {
    border-bottom: 0;
  }
}
</style>
