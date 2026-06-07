<template>
  <footer class="mt-auto border-t border-zinc-200">
    <div class="max-w-3xl mx-auto px-8 py-8">
      <div class="flex items-center justify-between mb-6 pb-6 border-b border-zinc-200">
        <RouterLink to="/" class="flex items-center gap-2 text-zinc-900 font-bold hover:text-zinc-600 transition-colors">
          <BookOpen class="h-5 w-5" />
          <span>Blog App Vue</span>
        </RouterLink>
        <nav class="flex gap-6 text-sm">
          <RouterLink to="/" class="text-zinc-600 hover:text-zinc-900 transition-colors">Home</RouterLink>
          <a href="#" class="text-zinc-600 hover:text-zinc-900 transition-colors">About</a>
          <a href="#" class="text-zinc-600 hover:text-zinc-900 transition-colors">Contact</a>
        </nav>
      </div>
      <p class="text-xs text-zinc-500 text-center">© 2024 Blog App Vue. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { BookOpen } from 'lucide-vue-next'
</script>
