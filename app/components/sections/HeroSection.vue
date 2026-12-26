<template>
  <section id="top" class="hero anchor-target">
    <div class="shell hero__grid">
      <div class="hero__copy">
        <p class="hero__headline">启动器不必看见那么多东西</p>
        <h1 class="hero__title">
          Rust 写的、默认把游戏关进沙盒、启动只要半秒的 Windows Minecraft Java 版启动器。
        </h1>

        <div class="hero__actions">
          <span v-if="!download.ready" class="btn btn--primary" role="button" aria-disabled="true">
            下载暂未开放
          </span>
          <a v-else class="btn btn--primary" :href="download.portable.href">{{ download.portable.label }}</a>
          <a class="btn btn--quiet" href="#boundary">它能挡住什么</a>
        </div>

        <p v-if="!download.ready" class="hero__note">
          下载入口是占位常量（<code class="chip">app/utils/site.ts</code>），发布后改一处即可；当前版本号占位
          <span class="num">0.0.0-dev</span>。
        </p>

        <ul class="hero__facts">
          <li>零遥测：不采集、不自动上报、不写任何统计</li>
          <li>离线优先：断网状态下也能新建离线实例并启动</li>
          <li>MIT / Apache-2.0 双许可开源</li>
        </ul>
      </div>

      <figure class="panel">
        <figcaption class="panel__caption">默认档位挡住什么，一眼看完</figcaption>
        <ul class="panel__rows">
          <li v-for="row in rows" :key="row.tier" class="panel__row">
            <div class="panel__head">
              <span class="panel__tier">{{ row.tier }}</span>
              <span class="panel__state">{{ row.state }}</span>
            </div>
            <p class="panel__line">{{ row.line }}</p>
            <p class="panel__qualifier">{{ row.qualifier }}</p>
          </li>
        </ul>
        <a class="panel__link" href="#boundary">读完整的安全边界声明</a>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
import { DOWNLOAD } from '~/utils/site'

const download = DOWNLOAD

const rows = [
  {
    tier: '标准档',
    state: '默认开启',
    line: '挡管理员身份运行、无节制拉起子进程、写入其他实例或系统目录、环境变量注入 JVM 参数',
    qualifier: '限制写入与进程权限，不保证读隔离',
  },
  {
    tier: '严格档',
    state: '需手动开启',
    line: '额外挡读取桌面/文档/浏览器数据、无授权联网、创建子进程',
    qualifier: '会误杀部分 Mod，可一键回退',
  },
  {
    tier: '两者都',
    state: '挡不住',
    line: '内核/驱动层恶意代码、主动白名单授权的路径与 Mod、JVM 进程内已加载代码的后续行为',
    qualifier: '沙盒不是反作弊旁路',
  },
]
</script>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-block: clamp(48px, 7vw, 88px) clamp(56px, 8vw, 104px);
  border-bottom: 1px solid var(--line-faint);
}

/* 唯一的装饰：一条极淡的琥珀辉光从左上渗入，暗示"门槛" */
.hero::before {
  content: '';
  position: absolute;
  inset: -40% 45% auto -25%;
  height: 130%;
  background: radial-gradient(closest-side, var(--accent-wash), transparent 70%);
  pointer-events: none;
}

.hero__grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}

.hero__copy {
  display: grid;
  gap: var(--space-5);
  max-width: 40rem;
}

.hero__headline {
  color: var(--accent);
  font-size: clamp(2.1rem, 1.35rem + 3.1vw, 3.35rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.025em;
}

.hero__title {
  max-width: 36ch;
  color: var(--text-secondary);
  font-size: clamp(1.0625rem, 1rem + 0.35vw, 1.25rem);
  font-weight: 450;
  line-height: 1.75;
  letter-spacing: 0;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.hero__note {
  max-width: 48ch;
  color: var(--text-muted);
  font-size: 0.875rem;
}

.hero__facts {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-1);
  padding-top: var(--space-4);
  border-top: 1px solid var(--line-faint);
  color: var(--text-secondary);
  font-size: 0.9375rem;
}

.hero__facts li {
  position: relative;
  padding-left: var(--space-5);
}

.hero__facts li::before {
  content: '';
  position: absolute;
  top: 0.72em;
  left: 0;
  width: 10px;
  height: 1px;
  background: var(--line-strong);
}

/* 右侧主视觉：一块"档位面板"。靠分隔线与文字层级，不堆叠卡片 */
.panel {
  margin: 0;
  padding: var(--space-5);
  background: var(--bg-raised);
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-raised);
}

.panel__caption {
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--line-faint);
  color: var(--text-muted);
  font-size: 0.8125rem;
}

.panel__rows {
  display: grid;
}

.panel__row {
  display: grid;
  gap: var(--space-1);
  padding-block: var(--space-4);
  border-bottom: 1px solid var(--line-faint);
}

.panel__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
}

.panel__tier {
  color: var(--text-primary);
  font-weight: 650;
}

.panel__state {
  color: var(--text-muted);
  font-size: 0.75rem;
  font-weight: 600;
}

.panel__line {
  color: var(--text-secondary);
  font-size: 0.9375rem;
  line-height: 1.65;
}

.panel__qualifier {
  color: var(--text-muted);
  font-size: 0.8125rem;
  line-height: 1.6;
}

.panel__link {
  display: inline-block;
  margin-top: var(--space-4);
  border-bottom: 1px solid var(--accent-line);
  color: var(--accent);
  font-size: 0.9375rem;
  font-weight: 600;
  transition: color var(--dur) var(--ease-out);
}

.panel__link:hover {
  color: var(--accent-hover);
}

@media (max-width: 920px) {
  .hero__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
