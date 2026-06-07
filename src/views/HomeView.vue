<template>
  <div>
    <div class="mb-12 pb-6 border-b-2 border-zinc-900">
      <p class="text-xs tracking-widest text-zinc-600 uppercase mb-2">All Articles</p>
      <h1 class="text-4xl font-normal mb-2">Blog App Vue</h1>
      <p class="text-zinc-600 text-sm">{{ posts.length }} posts</p>
    </div>

    <div class="space-y-6">
      <article
        v-for="post in posts"
        :key="post.id"
        class="grid grid-cols-[3rem_1fr] gap-6 py-6 border-b border-zinc-200 hover:bg-zinc-50 px-4 rounded transition-colors"
      >
        <div class="text-xs text-zinc-400 pt-1">
          {{ post.id.substring(0, 8) }}
        </div>

        <div>
          <h2 class="text-xl font-normal mb-3 leading-snug">{{ capitalize(post.title) }}</h2>
          <p class="text-sm text-zinc-700 mb-3 leading-relaxed">{{ excerpt(post.content) }}</p>
          <RouterLink :to="`/post/${post.id}`" class="text-xs tracking-widest uppercase border-b border-current pb-0.5 hover:text-zinc-600 transition-colors">
            Read more →
          </RouterLink>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Post, PaginatedResponse } from '../types/post.ts'

const res = await fetch('https://api.oluwasetemi.dev/posts')

if (!res.ok) {
  throw new Error('Could not load posts. Please check your connection.')
}

const json: PaginatedResponse<Post> = await res.json()
const posts: Post[] = json.data

// ── Helpers ──────────────────────────────────────────────────────────────────

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

function excerpt(body: string): string {
  const words = body.replace(/\n/g, ' ').split(' ')
  return words.slice(0, 25).join(' ') + '…'
}
</script>