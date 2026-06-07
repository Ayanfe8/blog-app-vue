// src/router/index.ts

import {
  createRouter,
  createWebHashHistory,
  type RouteRecordRaw,   // TypeScript type for a route definition
} from 'vue-router'
import { defineAsyncComponent } from 'vue'

// ─── Lazy-loaded route components ──────────────────────────────────────────
//
// defineAsyncComponent wraps a dynamic import().
// The component's JS chunk is only downloaded when that route is first visited.
// loadingComponent → shown while the JS file downloads
// errorComponent   → shown if the download fails entirely
//
const HomeView = defineAsyncComponent({
  loader:           () => import('../views/HomeView.vue'),
  loadingComponent: { template: `<p style="text-align:center;padding:3rem">Loading…</p>` },
  errorComponent:   { template: `<p style="text-align:center;padding:3rem;color:red">Failed to load.</p>` },
  delay:   200,    // wait 200ms before showing loadingComponent (avoids flicker on fast connections)
  timeout: 10000,  // give up and show errorComponent after 10 s
})

const PostDetailView = defineAsyncComponent({
  loader:           () => import('../views/PostDetailView.vue'),
  loadingComponent: { template: `<p style="text-align:center;padding:3rem">Loading…</p>` },
  errorComponent:   { template: `<p style="text-align:center;padding:3rem;color:red">Failed to load.</p>` },
  delay:   200,
  timeout: 10000,
})

const NotFoundView = defineAsyncComponent({
  loader: () => import('../views/NotFoundView.vue'),
  delay:  200,
})

// ─── Route definitions ──────────────────────────────────────────────────────
//
// RouteRecordRaw[] is the TypeScript type for an array of route objects.
// This help with autocomplete and catches typos in route config.
//
const routes: RouteRecordRaw[] = [
  {
    path:      '/',
    name:      'home',
    component: HomeView,
  },
  {
    path:      '/post/:id',   // :id is a UUID string
    name:      'post-detail',
    component: PostDetailView,
    beforeEnter: (to) => {
      const id = to.params.id as string
      if (!id) return '/404'
    },
  },
  {
    path:      '/:pathMatch(.*)*',  // catch-all — matches any URL not defined above
    name:      'not-found',
    component: NotFoundView,
  },
]

// ─── Create and export the router ───────────────────────────────────────────
const router = createRouter({
  history:       createWebHashHistory(),   // uses # in URL — no server config needed
  routes,
  scrollBehavior: () => ({ top: 0 }),      // scroll to top on every navigation
})

export default router