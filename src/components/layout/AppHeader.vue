<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
const router = useRouter()
const route = useRoute()

const navItems = [
  { path: '/', label: '首页' },
  { path: '/party-booking', label: '生日派对预订' },
  { path: '/store-locator', label: '专卖店查询' },
]

const isActive = (path: string) => (path === '/' ? route.path === '/' : route.path.startsWith(path))

function go(path: string) {
  router.push(path)
}
</script>

<template>
  <header class="app-header">
    <div class="header-inner">
      <span class="brand" @click="go('/')">哈根达斯</span>
      <nav class="nav" role="navigation">
        <a
          v-for="item in navItems"
          :key="item.path"
          :class="['nav-link', { active: isActive(item.path) }]"
          href="#"
          @click.prevent="go(item.path)"
        >
          {{ item.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: $color-bg-elevated;
  box-shadow: $shadow-sm;
}

.header-inner {
  max-width: $content-max;
  margin: 0 auto;
  min-height: $header-height;
  height: auto;
  padding: $spacing-sm $spacing-lg;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-sm;
  flex-wrap: nowrap;
  @media (max-width: 768px) {
    padding: $spacing-sm $spacing-md;
    gap: $spacing-xs;
  }
}

.brand {
  font-size: 1.375rem;
  font-weight: 700;
  color: $color-primary;
  letter-spacing: -0.02em;
  cursor: pointer;
  transition: color $transition-fast, opacity $transition-fast;
  white-space: nowrap;
  flex-shrink: 0;
  @media (max-width: 480px) {
    font-size: 1.125rem;
  }
  &:hover {
    color: $color-primary-dark;
  }
  &:active {
    opacity: 0.9;
  }
}

.nav {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 1;
  min-width: 0;
}

.nav-link {
  padding: $spacing-xs $spacing-sm;
  color: $color-text-secondary;
  text-decoration: none;
  font-size: 0.9375rem;
  font-weight: 500;
  border-radius: $radius-md;
  transition: color $transition-fast, background-color $transition-fast;
  white-space: nowrap;
  @media (max-width: 480px) {
    font-size: 0.8125rem;
    padding: $spacing-xs 6px;
  }
  &:hover {
    color: $color-primary;
    background: $color-primary-soft;
  }
  &:active {
    background: rgba(183, 28, 59, 0.12);
  }
  &.active {
    color: $color-primary;
    background: $color-primary-soft;
  }
}
</style>
