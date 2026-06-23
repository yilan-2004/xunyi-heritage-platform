import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/home' },

  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: '首页 · 寻遗' }
  },
  {
    path: '/heritage',
    name: 'Heritage',
    component: () => import('@/views/HeritageView.vue'),
    meta: { title: '非遗宝库 · 寻遗' }
  },
  {
    path: '/heritage/:id',
    name: 'HeritageDetail',
    component: () => import('@/views/HeritageDetailView.vue'),
    meta: { title: '非遗详情 · 寻遗' }
  },
  {
    path: '/map',
    name: 'Map',
    component: () => import('@/views/HeritageMapView.vue'),
    meta: { title: '非遗地图 · 寻遗' }
  },
  {
    path: '/inheritance',
    name: 'Inheritance',
    component: () => import('@/views/InheritanceView.vue'),
    meta: { title: '匠心传承 · 寻遗' }
  },

  // 404
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: '页面未找到 · 寻遗' }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router