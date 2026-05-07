<script setup lang="ts">
import { useRouter } from 'vue-router'
import { HERO_IMAGE, PRODUCT_GALLERY_IMAGES } from '@/constants/productImages'

const router = useRouter()

function onImgError(e: Event) {
  const el = e.target as HTMLImageElement
  if (el) el.style.display = 'none'
}
</script>

<template>
  <section class="page-home">
    <div
      class="hero"
      :style="{ backgroundImage: `url(${HERO_IMAGE.path})` }"
    >
      <div class="hero-overlay" />
      <div class="hero-text">
        <h1 class="hero-title">欢迎来到哈根达斯</h1>
        <p class="hero-desc">预订生日派对，或查找您身边的专卖店，让每一刻都值得回味</p>
      </div>
    </div>

    <div class="page-home-inner">
    <div v-if="PRODUCT_GALLERY_IMAGES.length" class="product-section">
      <h2 class="section-title">精选产品</h2>
      <div class="product-gallery">
        <div
          v-for="(item, index) in PRODUCT_GALLERY_IMAGES"
          :key="index"
          class="product-card"
        >
          <div class="product-img-wrap">
            <img
              :src="item.path"
              :alt="item.name"
              class="product-img"
              @error="onImgError"
            >
          </div>
          <span class="product-name">{{ item.name }}</span>
        </div>
      </div>
    </div>

    <div class="cta-grid">
      <article class="cta-card" @click="router.push('/party-booking')">
        <div class="cta-icon">🎂</div>
        <h2 class="cta-title">生日派对预订</h2>
        <p class="cta-desc">专属派对空间与贴心服务，为寿星留下美好回忆</p>
        <span class="cta-btn">立即预订</span>
      </article>
      <article class="cta-card" @click="router.push('/store-locator')">
        <div class="cta-icon">📍</div>
        <h2 class="cta-title">专卖店查询</h2>
        <p class="cta-desc">查找离您最近的门店，营业时间与联系方式一目了然</p>
        <span class="cta-btn">查找门店</span>
      </article>
    </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.page-home {
  width: 100%;
  margin: 0;
  padding: 0;
}
.page-home-inner {
  max-width: $content-max;
  margin: 0 auto;
  padding: 0 $spacing-lg $spacing-3xl;
  @media (max-width: 768px) {
    padding: 0 $spacing-md $spacing-2xl;
  }
  @media (max-width: 480px) {
    padding: 0 $spacing-sm $spacing-xl;
  }
}

.hero {
  position: relative;
  width: 100%;
  min-height: 42vh;
  max-height: 520px;
  margin-bottom: $spacing-3xl;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: $color-border-light;
  display: flex;
  align-items: center;
  justify-content: center;
  @media (max-width: 768px) {
    min-height: 36vh;
    max-height: 400px;
  }
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.45) 100%);
  pointer-events: none;
}
.hero-text {
  position: relative;
  z-index: 1;
  max-width: $content-max;
  margin: 0 auto;
  margin-top: 10px;
  padding: $spacing-xl $spacing-lg;
  text-align: center;
  @media (max-width: 768px) {
    padding: $spacing-lg $spacing-md;
  }
  @media (max-width: 480px) {
    padding: $spacing-md $spacing-sm;
  }
}
.hero-title {
  margin: 0 0 $spacing-md;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 700;
  color: #fff;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
  letter-spacing: -0.03em;
  line-height: 1.2;
  @media (max-width: 480px) {
    font-size: 1.375rem;
  }
}
.hero-desc {
  margin: 0;
  font-size: 1.0625rem;
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  max-width: 480px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
  @media (max-width: 480px) {
    font-size: 0.9375rem;
  }
}

.product-section {
  margin-bottom: $spacing-3xl;
}
.section-title {
  margin: 0 0 $spacing-lg;
  font-size: 1.25rem;
  font-weight: 600;
  color: $color-text;
  text-align: center;
  @media (max-width: 480px) {
    font-size: 1.125rem;
    margin-bottom: $spacing-md;
  }
}
.product-gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-lg;
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-md;
  }
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: $spacing-sm;
  }
}
.product-card {
  background: $color-bg-elevated;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
  border: 1px solid $color-border-light;
  transition: box-shadow $transition-normal;
  &:hover {
    box-shadow: $shadow-md;
  }
}
.product-img-wrap {
  aspect-ratio: 1;
  background: $color-border-light;
  overflow: hidden;
}
.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.product-name {
  display: block;
  padding: $spacing-sm $spacing-md;
  font-size: 0.875rem;
  color: $color-text-secondary;
  text-align: center;
}

.cta-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-xl;
  max-width: 800px;
  margin: 0 auto;
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: $spacing-lg;
  }
  @media (max-width: 480px) {
    gap: $spacing-md;
  }
}

.cta-card {
  background: $color-bg-elevated;
  border-radius: $radius-lg;
  padding: $spacing-xl;
  box-shadow: $shadow-md;
  cursor: pointer;
  transition: transform $transition-normal, box-shadow $transition-normal;
  border: 1px solid $color-border-light;
  text-align: center;
  min-height: 44px;
  @media (max-width: 480px) {
    padding: $spacing-lg;
  }
  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-hover;
    border-color: transparent;
  }
  &:active {
    transform: translateY(-2px);
  }
}

.cta-icon {
  font-size: 2.5rem;
  margin-bottom: $spacing-md;
  line-height: 1;
  @media (max-width: 480px) {
    font-size: 2rem;
  }
}
.cta-title {
  margin: 0 0 $spacing-sm;
  font-size: 1.25rem;
  font-weight: 600;
  color: $color-text;
  @media (max-width: 480px) {
    font-size: 1.125rem;
  }
}
.cta-desc {
  margin: 0 0 $spacing-lg;
  font-size: 0.9375rem;
  color: $color-text-secondary;
  line-height: 1.5;
  @media (max-width: 480px) {
    font-size: 0.875rem;
    margin-bottom: $spacing-md;
  }
}
.cta-btn {
  display: inline-block;
  padding: $spacing-sm $spacing-lg;
  font-size: 0.9375rem;
  font-weight: 500;
  color: $color-primary;
  background: $color-primary-soft;
  border-radius: $radius-md;
  transition: background-color $transition-fast, color $transition-fast;
}
.cta-card:hover .cta-btn {
  background: $color-primary;
  color: #fff;
}
</style>
