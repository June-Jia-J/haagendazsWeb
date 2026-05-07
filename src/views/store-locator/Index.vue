<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useStoresStore } from '@/stores/stores'
import type { Store } from '@/api/stores'
import { STORE_PAGE_IMAGE } from '@/constants/productImages'

const storeStore = useStoresStore()

function onImgError(e: Event) {
  const el = e.target as HTMLImageElement
  if (el) el.style.display = 'none'
}
const drawerVisible = ref(false)
const currentStore = ref<Store | null>(null)

const filteredList = computed(() => storeStore.filteredList)
const cityOptions = computed(() => storeStore.cityOptions)

function districtOptionsForCity() {
  return storeStore.districtOptions(storeStore.query.city || '')
}

function onSearch() {
  // 查询条件已绑定 store.query，filteredList 自动更新
}

function openDetail(store: Store) {
  currentStore.value = store
  drawerVisible.value = true
}

function onCloseDrawer() {
  drawerVisible.value = false
  currentStore.value = null
}

onMounted(() => {
  storeStore.fetchStores()
})
</script>

<template>
  <section class="page-store-locator">
    <div class="page-container">
      <div class="page-banner">
        <img
          :src="STORE_PAGE_IMAGE.path"
          :alt="STORE_PAGE_IMAGE.name"
          @error="onImgError"
        >
      </div>
      <h1 class="page-title">专卖店查询</h1>
      <el-card class="query-card" shadow="hover">
        <el-form :inline="true" class="query-form">
          <el-form-item label="城市">
            <el-select
              v-model="storeStore.query.city"
              placeholder="请选择城市"
              clearable
              class="query-select"
              @change="storeStore.setQuery({ district: undefined })"
            >
              <el-option
                v-for="c in cityOptions"
                :key="c"
                :label="c"
                :value="c"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="区域">
            <el-select
              v-model="storeStore.query.district"
              placeholder="请选择区域"
              clearable
              class="query-select"
            >
              <el-option
                v-for="d in districtOptionsForCity()"
                :key="d"
                :label="d"
                :value="d"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="关键词">
            <el-input
              v-model="storeStore.query.keyword"
              placeholder="店名/地址"
              clearable
              class="query-input"
              @keyup.enter="onSearch"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onSearch">搜索</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <div v-loading="storeStore.loading" class="list-wrap">
        <el-empty
          v-if="!storeStore.loading && filteredList.length === 0"
          description="暂无匹配的门店，请调整筛选条件"
        />
        <div v-else class="store-list">
          <article
            v-for="store in filteredList"
            :key="store.id"
            class="store-card"
            @click="openDetail(store)"
          >
            <div class="store-name">{{ store.name }}</div>
            <div class="store-addr">{{ store.address }}</div>
            <div class="store-phone">{{ store.phone }}</div>
          </article>
        </div>
      </div>

      <el-drawer
        v-model="drawerVisible"
        title="门店详情"
        direction="rtl"
        size="400px"
        @close="onCloseDrawer"
      >
        <template v-if="currentStore">
          <div class="drawer-content">
            <p class="drawer-row"><span class="label">店名</span>{{ currentStore.name }}</p>
            <p class="drawer-row"><span class="label">地址</span>{{ currentStore.address }}</p>
            <p class="drawer-row"><span class="label">区域</span>{{ currentStore.city }} {{ currentStore.district }}</p>
            <p class="drawer-row"><span class="label">营业时间</span>{{ currentStore.businessHours }}</p>
            <p class="drawer-row"><span class="label">电话</span>{{ currentStore.phone }}</p>
          </div>
        </template>
      </el-drawer>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.page-store-locator {
  width: 100%;
}

.page-banner {
  width: 100%;
  max-width: 640px;
  margin: 0 auto $spacing-lg;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
  background: $color-border-light;
  aspect-ratio: 16 / 6;
  height: 200px;
  box-sizing: border-box;
  @media (max-width: 480px) {
    height: 160px;
    margin-bottom: $spacing-md;
    max-width: 100%;
  }
  img {
    width: 100%;
    height: 100%;
    max-width: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
    vertical-align: middle;
  }
}

.query-card {
  margin-bottom: $spacing-xl;
  padding: $spacing-lg;
  @media (max-width: 480px) {
    padding: $spacing-md;
    margin-bottom: $spacing-lg;
  }
}
.query-form {
  margin-bottom: 0;
}
.query-select {
  width: 160px;
}
.query-input {
  width: 180px;
}
@media (max-width: 768px) {
  .query-form :deep(.el-form-item) {
    margin-bottom: $spacing-sm;
  }
  .query-select,
  .query-input {
    width: 100%;
    min-width: 140px;
  }
}
@media (max-width: 480px) {
  .query-form :deep(.el-form-item) {
    margin-bottom: $spacing-md;
    width: 100%;
    margin-right: 0;
    flex-direction: column;
    align-items: stretch;
  }
  /* 让 label 与输入区同一左边线，且每行同宽 */
  .query-form :deep(.el-form-item__label) {
    width: 100% !important;
    max-width: 100% !important;
    padding-right: 0 !important;
    text-align: left;
    justify-content: flex-start;
    color: $color-text-secondary;
    font-size: 0.875rem;
  }
  .query-form :deep(.el-form-item__content) {
    width: 100%;
    margin-left: 0 !important;
  }
  .query-form :deep(.el-input),
  .query-form :deep(.el-select),
  .query-form :deep(.el-date-editor) {
    width: 100%;
  }
  /* 搜索按钮也铺满一行，更像移动端表单 */
  .query-form :deep(.el-button) {
    width: 100%;
  }
}

.list-wrap {
  min-height: 200px;
}

.store-list {
  display: grid;
  gap: $spacing-lg;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
}

.store-card {
  background: $color-bg-elevated;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  box-shadow: $shadow-sm;
  border: 1px solid $color-border-light;
  cursor: pointer;
  transition: transform $transition-normal, box-shadow $transition-normal, border-color $transition-fast;
  min-height: 44px;
  @media (max-width: 480px) {
    padding: $spacing-md;
  }
  &:hover {
    transform: translateY(-3px);
    box-shadow: $shadow-lg;
    border-color: transparent;
  }
  &:active {
    transform: translateY(-1px);
  }
}

.store-name {
  font-weight: 600;
  font-size: 1rem;
  margin-bottom: $spacing-sm;
  color: $color-text;
}
.store-addr,
.store-phone {
  font-size: 0.875rem;
  color: $color-text-secondary;
  margin-bottom: $spacing-xs;
  line-height: 1.4;
}
.store-phone {
  margin-bottom: 0;
}

.drawer-content {
  padding: $spacing-sm 0;
}
.drawer-row {
  margin: 0 0 $spacing-md;
  line-height: 1.6;
  color: $color-text-secondary;
  .label {
    display: inline-block;
    min-width: 72px;
    color: $color-text;
    font-weight: 500;
  }
}
</style>
