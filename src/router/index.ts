// src/router/index.ts

import {
  createRouter,
  createWebHashHistory,
  type RouteRecordRaw,
} from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: '/post/:id',
    name: 'post-detail',
    component: () => import('../views/PostDetailView.vue'),
    beforeEnter: (to) => {
      const id = to.params.id as string
      if (!id || id.trim() === '') return { name: 'not-found' }
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
  },
]

// ─── Create and export the router ───────────────────────────────────────────
const router = createRouter({
  history:       createWebHashHistory(),   // uses # in URL — no server config needed
  routes,
  scrollBehavior: () => ({ top: 0 }),      // scroll to top on every navigation
})

export default router