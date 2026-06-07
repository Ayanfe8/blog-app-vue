<template>
  <div class="text-center py-20 px-4">
    <p class="text-9xl font-bold text-zinc-200 leading-none mb-6 select-none">404</p>
    <h1 class="text-3xl font-normal mb-4">Page Not Found</h1>
    <p class="text-zinc-600 mb-8">
      The address
      <code class="bg-amber-50 text-amber-700 px-2 py-1 rounded text-sm font-mono">{{ route.fullPath }}</code>
      doesn't exist in this app.
    </p>
    <RouterLink to="/" class="inline-block px-8 py-3 bg-zinc-900 text-white rounded text-sm hover:bg-zinc-800 transition-colors">
      ← Return to Home
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>