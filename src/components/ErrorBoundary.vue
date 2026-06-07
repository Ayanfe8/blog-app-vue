<template>
  <div v-if="error" class="flex flex-col items-center justify-center text-center py-20 px-4" role="alert">
    <div class="text-5xl text-zinc-300 mb-6">✕</div>
    <h2 class="text-2xl font-normal mb-3">Something went wrong</h2>
    <p class="text-zinc-600 text-sm mb-8 max-w-sm">{{ error.message }}</p>
    <div class="flex gap-3 justify-center">
      <button @click="retry" class="px-5 py-2 border border-zinc-300 rounded hover:border-zinc-600 transition-colors text-sm">
        Try again
      </button>
      <RouterLink to="/" class="px-5 py-2 bg-zinc-900 text-white rounded hover:bg-zinc-800 transition-colors text-sm">
        Go home
      </RouterLink>
    </div>
  </div>

  <slot v-else />
</template>

<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const error  = ref<Error | null>(null)
const router = useRouter()

onErrorCaptured((err: Error, _instance, info: string): boolean => {
  console.error('[ErrorBoundary]', err.message, '| info:', info)
  error.value = err
  return false
})

function retry(): void {
  error.value = null
  router.go(0)
}
</script>