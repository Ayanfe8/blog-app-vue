<template>
  <div class="max-w-2xl mx-auto px-4 py-10">
    <nav class="flex gap-3 mb-10">
      <button @click="router.go(-1)"
        class="text-sm border border-zinc-300 px-4 py-2 rounded
               hover:border-zinc-500 transition-colors">
        ← Back
      </button>
      <RouterLink to="/"
        class="text-sm border border-zinc-300 px-4 py-2 rounded
               hover:border-zinc-500 transition-colors">
        Home
      </RouterLink>
    </nav>

    <div v-if="post">
      <span class="text-xs uppercase tracking-widest text-amber-600
                   border border-amber-400 px-2 py-1 rounded mb-6 inline-block">
        {{ post.slug ?? 'Article' }}
      </span>

      <h1 class="text-3xl font-serif font-normal leading-tight mt-4 mb-6">
        {{ post.title }}
      </h1>

      <div class="w-10 h-0.5 bg-amber-500 mb-8"></div>

      <div class="prose max-w-none">
        <p class="text-base leading-relaxed text-zinc-700 first-letter:text-5xl
                  first-letter:font-serif first-letter:float-left
                  first-letter:mr-2 first-letter:text-amber-500
                  first-letter:leading-none">
          {{ post.content }}
        </p>
      </div>
    </div>

    <div v-else class="text-center py-20 text-zinc-400">
      Loading post...
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import type { Post } from '@/types/post.ts'

const route  = useRoute()
const router = useRouter()
const id     = route.params.id as string

const post = ref<Post | null>(null)

try {
  const res = await fetch(`https://api.oluwasetemi.dev/posts/${id}`)
  if (!res.ok) throw new Error(`Post not found: ${res.status}`)
  post.value = await res.json()
} catch (err) {
  console.error('[PostDetailView] fetch failed:', err)
  throw err
}
</script>