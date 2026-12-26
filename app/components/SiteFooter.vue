<template>
  <footer class="footer">
    <div class="shell footer__grid">
      <div class="footer__brand">
        <p class="footer__name">Light Craft Launcher（LCL）</p>
        <p class="footer__meta">版本 <span class="num">0.0.0-dev</span>（占位）· Windows 10 / 11（x64、arm64）</p>
        <p class="footer__meta">许可 <span class="footer__license">MIT / Apache-2.0 双许可</span></p>
      </div>

      <nav class="footer__nav" aria-label="页脚导航">
        <a class="footer__link" href="#sandbox">三档沙盒</a>
        <a class="footer__link" href="#targets">目标值</a>
        <a class="footer__link" href="#boundary">安全边界</a>
        <a class="footer__link" href="#faq">常见问题</a>
        <span class="footer__placeholder" title="发布后替换为真实仓库地址">源码仓库（占位）</span>
      </nav>
    </div>

    <div class="shell footer__base">
      <p class="footer__note">
        本页自身同样遵守零遥测：没有统计脚本、没有广告或分析 SDK、没有在线字体 CDN、没有任何第三方请求。
      </p>
      <p class="footer__note">
        © {{ year }} LCL 贡献者 · Light Craft Launcher 与 Minecraft 无隶属关系；Minecraft 是 Mojang Studios 的商标。
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  padding-block: var(--space-7) var(--space-6);
  background: var(--bg-sunken);
  border-top: 1px solid var(--line);
}

.footer__grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-6);
}

.footer__brand {
  display: grid;
  gap: var(--space-2);
}

.footer__name {
  color: var(--text-primary);
  font-weight: 650;
}

.footer__meta {
  color: var(--text-muted);
  font-size: 0.875rem;
}

.footer__license {
  color: var(--text-secondary);
  font-weight: 600;
}

.footer__nav {
  display: flex;
  flex-wrap: wrap;
  align-content: start;
  gap: var(--space-2) var(--space-5);
}

.footer__link {
  border-bottom: 1px solid transparent;
  color: var(--text-secondary);
  font-size: 0.875rem;
  transition: color var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out);
}

.footer__link:hover {
  border-bottom-color: var(--accent-line);
  color: var(--accent);
}

.footer__placeholder {
  color: var(--text-muted);
  font-size: 0.875rem;
  border-bottom: 1px dashed var(--line-strong);
}

.footer__base {
  display: grid;
  gap: var(--space-1);
  margin-top: var(--space-6);
  padding-top: var(--space-4);
  border-top: 1px solid var(--line-faint);
}

.footer__note {
  color: var(--text-muted);
  font-size: 0.8125rem;
  line-height: 1.7;
}
</style>
