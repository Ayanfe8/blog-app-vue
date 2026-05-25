<template>
  <div id="layout">

    <header class="site-header">
      <RouterLink to="/" class="logo">📖 Blog App Vue</RouterLink>
    </header>

    <main class="site-main">
      <ErrorBoundary>
        <RouterView v-slot="{ Component, route }">
          <Transition name="fade" mode="out-in">
            
            <Suspense :key="route.path">
              <template #default>
                <component :is="Component" />
              </template>
              <template #fallback>
                <LoadingSpinner />
              </template>
            </Suspense>

          </Transition>
        </RouterView>
      </ErrorBoundary>

    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'
import ErrorBoundary from './components/ErrorBoundary.vue'
import LoadingSpinner from './components/LoadingSpinner.vue'
</script>

<style>
/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: Georgia, serif;
  background: #faf9f6;
  color: #1a1a1a;
  line-height: 1.7;
}

a { color: inherit; text-decoration: none; }

/* ── Layout ── */
#layout { min-height: 100vh; display: flex; flex-direction: column; }

.site-header {
  background: #1a1a1a;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 50;
}

.logo { color: #fff; font-size: 1.2rem; font-weight: bold; }
.logo:hover { color: #f0c060; }

.site-main {
  flex: 1;
  max-width: 860px;
  margin: 0 auto;
  padding: 3rem 2rem;
  width: 100%;
}

/* ── Page transitions ── */
.fade-enter-active,
.fade-leave-active  { transition: opacity 0.25s ease; }
.fade-enter-from,
.fade-leave-to      { opacity: 0; }
</style>