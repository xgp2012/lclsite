<template>
  <section id="sandbox" class="section anchor-target">
    <div class="shell">
      <header class="section__head">
        <h2 class="section__title">三档沙盒：标准档能挡什么、挡不住什么</h2>
        <p class="section__lead">
          标准档是默认档，靠受限令牌与作业对象收敛进程与权限；但在文件系统层面它只能"限制写入"，不能"禁止读取"。要真正做到读不到桌面、文档、浏览器配置，必须开严格档。
        </p>
        <p class="honesty">
          <span class="honesty__bar" aria-hidden="true"></span>
          标准档 = 防误伤与降权限；严格档 = 真隔离。这两件事不能混着说。
        </p>
      </header>

      <!-- 逐项能力表：桌面端是表格，窄屏横向滚动 -->
      <div class="scroll-x" tabindex="0" role="region" aria-labelledby="matrix-caption">
        <table class="matrix">
          <caption id="matrix-caption">
            三档沙盒逐项能力对比。表中"挡住"表示该档位对这项能力做了限制。
          </caption>
          <thead>
            <tr>
              <th scope="col" class="matrix__ability">能力项</th>
              <th scope="col">
                <span class="matrix__name">关闭档</span>
                <span class="tag tag--quiet">实例级可选</span>
              </th>
              <th scope="col" class="is-default">
                <span class="matrix__name">标准档</span>
                <span class="tag tag--target">默认档</span>
              </th>
              <th scope="col">
                <span class="matrix__name">严格档</span>
                <span class="tag tag--quiet">需手动开启</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in sandboxMatrix" :key="row.label">
              <th scope="row" class="matrix__ability">{{ row.label }}</th>
              <td v-for="tier in tiers" :key="tier" :class="{ 'is-default': tier === 'standard' }">
                <span class="mark" :class="row[tier] ? 'mark--yes' : 'mark--no'">
                  <span aria-hidden="true">{{ row[tier] ? '✓' : '–' }}</span>
                  <span class="sr-only">{{ row[tier] ? '挡住' : '挡不住' }}</span>
                </span>
                <span v-if="row.caveat && row[tier]" class="mark__note">代价</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 三档说明：逐档写清机制、能挡、挡不住 -->
      <ol class="tier-cards">
        <li
          v-for="tier in sandboxTiers"
          :key="tier.id"
          class="tier-card"
          :class="{ 'tier-card--default': tier.id === 'standard' }"
        >
          <div class="tier-card__head">
            <h3 class="tier-card__name">{{ tier.name }}</h3>
            <span class="tag" :class="tier.id === 'standard' ? 'tag--target' : 'tag--quiet'">{{ tier.scope }}</span>
          </div>

          <dl class="tier-card__body">
            <div>
              <dt>机制</dt>
              <dd>{{ tier.mechanism }}</dd>
            </div>
            <div>
              <dt>能挡住</dt>
              <dd>{{ tier.can }}</dd>
            </div>
            <div class="is-cannot">
              <dt>挡不住</dt>
              <dd>{{ tier.cannot }}</dd>
            </div>
            <div>
              <dt>兼容性</dt>
              <dd><span class="num">{{ tier.compatibility }}</span> — {{ tier.compatibilityNote }}</dd>
            </div>
          </dl>

          <p class="tier-card__note">{{ tier.note }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import { sandboxMatrix, sandboxTiers } from '~/data/content'

const tiers = ['off', 'standard', 'strict'] as const
</script>

<style scoped>
.honesty {
  display: flex;
  gap: var(--space-3);
  max-width: var(--measure);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--accent-line);
  border-radius: var(--radius-card);
  background: var(--accent-wash);
  color: var(--text-primary);
  font-size: 0.9375rem;
  font-weight: 600;
}

.honesty__bar {
  flex: none;
  width: 3px;
  align-self: stretch;
  background: var(--accent);
}

/* ---- 能力表 ---- */

.matrix {
  width: 100%;
  min-width: 640px;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  background: var(--bg-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
  font-size: 0.9375rem;
}

.matrix caption {
  caption-side: top;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--line);
  border-bottom: 0;
  border-radius: var(--radius-card) var(--radius-card) 0 0;
  background: var(--bg-inset);
  color: var(--text-muted);
  font-size: 0.8125rem;
  text-align: left;
}

.matrix th,
.matrix td {
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--line-faint);
  text-align: center;
  vertical-align: middle;
}

.matrix thead th {
  background: var(--bg-inset);
  vertical-align: bottom;
}

.matrix__name {
  display: block;
  color: var(--text-primary);
  font-size: 0.9375rem;
  font-weight: 650;
}

.matrix thead .tag {
  margin-top: var(--space-1);
}

.matrix__ability {
  width: 46%;
  color: var(--text-secondary);
  font-weight: 450;
  text-align: left;
}

.matrix tbody tr:last-child th,
.matrix tbody tr:last-child td {
  border-bottom: 0;
}

.is-default {
  background: color-mix(in srgb, var(--accent) 6%, transparent);
}

.mark {
  font-size: 1rem;
  font-weight: 700;
  line-height: 1;
}

.mark--yes {
  color: var(--accent);
}

.mark--no {
  color: var(--text-muted);
  font-weight: 500;
}

.mark__note {
  display: block;
  margin-top: 2px;
  color: var(--warn);
  font-size: 0.75rem;
}

/* ---- 三档说明卡 ---- */

.tier-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-5);
}

.tier-card {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  padding: var(--space-5);
  background: var(--bg-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
}

.tier-card--default {
  border-color: var(--accent-line);
}

.tier-card__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.tier-card__name {
  font-size: 1.125rem;
}

.tier-card__body {
  display: grid;
  gap: var(--space-3);
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.875rem;
  line-height: 1.7;
}

.tier-card__body dt {
  color: var(--text-muted);
  font-size: 0.75rem;
  font-weight: 600;
}

.tier-card__body dd {
  margin: 0;
}

.tier-card__body .is-cannot dt {
  color: var(--warn);
}

.tier-card__note {
  padding-top: var(--space-3);
  border-top: 1px solid var(--line-faint);
  color: var(--text-muted);
  font-size: 0.8125rem;
  line-height: 1.65;
}

@media (max-width: 980px) {
  .tier-cards {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
