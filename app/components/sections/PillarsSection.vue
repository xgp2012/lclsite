<template>
  <section id="pillars" class="section anchor-target">
    <div class="shell">
      <header class="section__head">
        <h2 class="section__title">三条红线，不以"体验"为名让路</h2>
        <p class="section__lead">
          LCL 把"不做什么"当成产品的一部分：不收集数据、不在断网时拦住你、不替你改设置。下面三条是 v1 的验收项，不是宣传口径。
        </p>
      </header>

      <ul class="pillars">
        <li v-for="pillar in pillars" :key="pillar.id" class="pillar">
          <h3 class="pillar__title">{{ pillar.title }}</h3>
          <p class="pillar__paraphrase">{{ pillar.paraphrase }}</p>
          <ul class="pillar__list">
            <li v-for="line in pillar.detail" :key="line">{{ line }}</li>
          </ul>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { pillars } from '~/data/content'
</script>

<style scoped>
.pillars {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

/* 卡片之间靠 1px 边框与背景色差分层，不用投影 */
.pillar {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  padding: var(--space-5);
  background: var(--bg-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
  transition: border-color var(--dur) var(--ease-out), background-color var(--dur) var(--ease-out);
}

.pillar:hover {
  background: var(--bg-raised-hover);
  border-color: var(--line-strong);
}

.pillar__title {
  font-size: 1.25rem;
}

.pillar__paraphrase {
  color: var(--accent);
  font-size: 0.9375rem;
  line-height: 1.65;
}

.pillar__list {
  display: grid;
  gap: var(--space-2);
  padding-top: var(--space-3);
  border-top: 1px solid var(--line-faint);
  color: var(--text-secondary);
  font-size: 0.9375rem;
  line-height: 1.65;
}

.pillar__list li {
  position: relative;
  padding-left: 14px;
}

.pillar__list li::before {
  content: '';
  position: absolute;
  top: 0.78em;
  left: 0;
  width: 5px;
  height: 5px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
}

@media (max-width: 900px) {
  .pillars {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
