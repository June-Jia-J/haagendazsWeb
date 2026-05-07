<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>

<template>
  <div class="app-wrap">
    <AppHeader />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.app-wrap {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: $color-bg;
}

.main-content {
  flex: 1;
  min-width: 0;
  width: 100%;
  min-height: calc(100vh - 64px - 80px);
  padding-bottom: calc(80px + env(safe-area-inset-bottom, 0px));
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.2s ease;
}
.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}
</style>
