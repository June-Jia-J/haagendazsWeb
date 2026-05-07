import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/home/Index.vue'),
      meta: { title: '首页' },
    },
    {
      path: '/party-booking',
      name: 'party-booking',
      component: () => import('@/views/party-booking/Index.vue'),
      meta: { title: '生日派对预订' },
    },
    {
      path: '/store-locator',
      name: 'store-locator',
      component: () => import('@/views/store-locator/Index.vue'),
      meta: { title: '专卖店查询' },
    },
  ],
})

export default router
