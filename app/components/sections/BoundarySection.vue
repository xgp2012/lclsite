<template>
  <section id="boundary" class="section anchor-target">
    <div class="shell">
      <header class="section__head">
        <h2 class="section__title">诚实的安全边界</h2>
        <p class="section__lead">
          这一节逐字照抄计划书 §2.4，不删不改。下面每一行都带档位，因为档位不同，能挡的东西不一样。
        </p>
      </header>

      <div class="boundary">
        <p class="boundary__lead">
          <template v-for="(part, index) in leadParts" :key="index">
            <b v-if="part.strong">{{ part.text }}</b>
            <template v-else>{{ part.text }}</template>
          </template>
        </p>

        <ul class="boundary__groups">
          <li
            v-for="group in securityBoundary.groups"
            :key="group.id"
            class="group"
            :class="{ 'group--cannot': group.tone === 'cannot' }"
          >
            <h3 class="group__label">{{ group.label }}</h3>
            <ul class="group__items">
              <li v-for="item in group.items" :key="item.text">
                <span class="group__bullet" aria-hidden="true"></span>
                <span>
                  <template v-if="item.code">
                    {{ item.text.split(item.code)[0] }}<code class="chip">{{ item.code }}</code>{{ item.text.split(item.code)[1] }}
                  </template>
                  <template v-else>{{ item.text }}</template>
                </span>
              </li>
            </ul>
          </li>
        </ul>

        <p class="boundary__disclaimer">
          <span class="boundary__mark" aria-hidden="true">!</span>
          {{ securityBoundary.disclaimer }}
        </p>
      </div>

      <details class="shortfalls">
        <summary class="shortfalls__summary">
          <span class="shortfalls__title">{{ t.shortfallsTitle }}</span>
          <span class="shortfalls__hint">{{ t.shortfallsHint }}</span>
        </summary>

        <div class="scroll-x" tabindex="0" role="region" :aria-label="t.shortfallsCaption">
          <table class="shortfalls__table">
            <thead>
              <tr>
                <th scope="col">{{ t.shortfallsHead[0] }}</th>
                <th scope="col">{{ t.shortfallsHead[1] }}</th>
                <th scope="col">{{ t.shortfallsHead[2] }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in shortfalls" :key="row.shortfall">
                <th scope="row">{{ row.shortfall }}</th>
                <td>{{ row.who }}</td>
                <td>{{ row.response }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </div>
  </section>
</template>

<script setup lang="ts">
import { securityBoundary, shortfalls } from '~/data/spec'
import { currentLocale } from '~/locales'

const t = currentLocale

const leadParts = securityBoundary.lead
  .split(/(\*\*[^*]+\*\*)/g)
  .filter(Boolean)
  .map((part) =>
    part.startsWith('**')
      ? { strong: true, text: part.slice(2, -2) }
      : { strong: false, text: part },
  )
</script>

<style scoped>
.boundary {
  display: grid;
  gap: var(--space-5);
  max-width: 60rem;
  padding: clamp(20px, 3vw, 36px);
  background: var(--bg-raised);
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  border-radius: var(--radius-card);
}

.boundary__lead {
  color: var(--text-primary);
  font-size: clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem);
  line-height: 1.8;
}

.boundary__lead b {
  color: var(--accent);
  font-weight: 650;
}

.boundary__groups {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: var(--space-4);
  padding-top: var(--space-5);
  border-top: 1px solid var(--line-faint);
}

.group {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  padding: var(--space-4);
  background: var(--bg-inset);
  border: 1px solid var(--line-faint);
  border-radius: var(--radius-control);
}

.group__label {
  color: var(--text-primary);
  font-size: 0.9375rem;
  font-weight: 650;
  line-height: 1.5;
}

.group--cannot .group__label {
  color: var(--warn);
}

.group__items {
  display: grid;
  gap: var(--space-2);
  color: var(--text-secondary);
  font-size: 0.9375rem;
  line-height: 1.65;
}

.group__items li {
  display: grid;
  grid-template-columns: 8px 1fr;
  gap: var(--space-2);
}

.group__bullet {
  width: 6px;
  height: 6px;
  margin-top: 0.62em;
  border-radius: 1px;
  background: var(--accent);
}

.group--cannot .group__bullet {
  background: var(--warn);
}

.boundary__disclaimer {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: var(--bg-sunken);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-control);
  color: var(--text-primary);
  font-size: 0.9375rem;
  font-weight: 600;
}

.boundary__mark {
  flex: none;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  border: 1px solid var(--warn);
  border-radius: 50%;
  color: var(--warn);
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;
}

.shortfalls {
  margin-top: var(--space-5);
  background: var(--bg-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
}

.shortfalls__summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3) var(--space-4);
  padding: var(--space-4) var(--space-5);
  border-radius: var(--radius-card);
  cursor: pointer;
  list-style: none;
}

.shortfalls__summary::-webkit-details-marker {
  display: none;
}

.shortfalls__summary:hover {
  background: var(--bg-raised-hover);
}

.shortfalls__title {
  font-size: 1.0625rem;
  font-weight: 650;
}

.shortfalls__hint {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--text-muted);
  font-size: 0.875rem;
  white-space: nowrap;
}

.shortfalls__hint::after {
  content: '';
  width: 7px;
  height: 7px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: rotate(45deg) translateY(-2px);
  transition: transform var(--dur) var(--ease-out);
}

.shortfalls[open] .shortfalls__hint {
  color: var(--accent);
}

.shortfalls[open] .shortfalls__hint::after {
  transform: rotate(225deg) translateY(-2px);
}

.shortfalls .scroll-x {
  border-top: 1px solid var(--line-faint);
  border-radius: 0 0 var(--radius-card) var(--radius-card);
}

.shortfalls__table {
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  font-size: 0.9375rem;
}

.shortfalls__table th,
.shortfalls__table td {
  padding: var(--space-3) var(--space-5);
  border-bottom: 1px solid var(--line-faint);
  text-align: left;
  vertical-align: top;
  line-height: 1.65;
}

.shortfalls__table thead th {
  background: var(--bg-inset);
  color: var(--text-muted);
  font-size: 0.8125rem;
  font-weight: 600;
}

.shortfalls__table tbody th {
  width: 26%;
  color: var(--text-primary);
  font-weight: 600;
}

.shortfalls__table tbody td {
  color: var(--text-secondary);
}

.shortfalls__table tbody tr:last-child th,
.shortfalls__table tbody tr:last-child td {
  border-bottom: 0;
}
</style>
