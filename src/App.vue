<template>
  <div id="layout" class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-50 bg-zinc-900 px-8 py-4 backdrop-blur-sm">
      <RouterLink to="/" class="flex items-center gap-2 text-white text-lg font-bold hover:text-zinc-300 transition-colors">
        <BookOpen class="h-5 w-5" />
        Blog App Vue
      </RouterLink>
    </header>

    <main class="flex-1 max-w-3xl mx-auto w-full px-8 py-12">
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

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'
import { BookOpen } from 'lucide-vue-next'
import ErrorBoundary from './components/ErrorBoundary.vue'
import LoadingSpinner from './components/LoadingSpinner.vue'
import TheFooter from './components/TheFooter.vue'
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>