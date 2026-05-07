<template>
  <footer class="app-footer" role="contentinfo">
    <div class="footer-inner">
      <div class="footer-links">
        <router-link to="/" class="footer-link">首页</router-link>
        <router-link to="/party-booking" class="footer-link">生日派对预订</router-link>
        <router-link to="/store-locator" class="footer-link">专卖店查询</router-link>
      </div>
      <p class="copyright">© 2025 哈根达斯官网 · 生日派对预订与专卖店查询</p>
    </div>
  </footer>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.app-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background: $color-bg-elevated;
  color: $color-text-muted;
  padding: $spacing-md 16px;
  padding-bottom: calc(#{$spacing-md} + env(safe-area-inset-bottom, 0px));
  border-top: 1px solid $color-border-light;
  box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.04);
  box-sizing: border-box;
  min-height: 72px;
  @media (max-width: 768px) {
    padding: $spacing-sm 16px;
    padding-bottom: calc(#{$spacing-sm} + env(safe-area-inset-bottom, 0px));
  }
}

.footer-inner {
  max-width: $content-max;
  margin: 0 auto;
  padding: 0 4px;
  text-align: center;
  box-sizing: border-box;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: $spacing-md;
  margin-bottom: $spacing-sm;
  @media (max-width: 480px) {
    gap: $spacing-sm;
    margin-bottom: $spacing-xs;
  }
}
.footer-link {
  color: $color-text-secondary;
  text-decoration: none;
  font-size: 0.8125rem;
  font-weight: 500;
  transition: color $transition-fast;
  white-space: nowrap;
  &:hover {
    color: $color-primary;
  }
}

.copyright {
  margin: 0;
  padding: 0 4px;
  font-size: 0.75rem;
  color: $color-text-muted;
  line-height: 1.4;
  overflow-wrap: break-word;
  word-break: break-word;
}
</style>
