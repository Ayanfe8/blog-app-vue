<template>
  <div>
    <div class="page-header">
      <p class="eyebrow">All Articles</p>
      <h1 class="page-title">Blog App Vue</h1>
      <p class="page-meta">{{ posts.length }} posts</p>
    </div>

    <div class="posts-list">
      <article
        v-for="post in posts"
        :key="post.id"
        class="post-card"
      >
        <span class="post-num">{{ String(post.id).padStart(2, '0') }}</span>

        <div class="post-content">
          <h2 class="post-title">{{ capitalize(post.title) }}</h2>
          <p  class="post-excerpt">{{ excerpt(post.body) }}</p>
          <RouterLink :to="`/post/${post.id}`" class="read-link">
            Read more →
          </RouterLink>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Post } from '../types/post.ts'

const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=20')

if (!res.ok) {
  throw new Error('Could not load posts. Please check your connection.')
}

const posts: Post[] = await res.json()

// ── Helpers ──────────────────────────────────────────────────────────────────

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

function excerpt(body: string): string {
  const words = body.replace(/\n/g, ' ').split(' ')
  return words.slice(0, 25).join(' ') + '…'
}
</script>

<style scoped>
.page-header {
  margin-bottom: 3rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #1a1a1a;
}

.eyebrow {
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #888;
  margin-bottom: 0.5rem;
}

.page-title {
  font-size: 2.5rem;
  font-weight: normal;
  margin-bottom: 0.4rem;
}

.page-meta { color: #888; font-size: 0.85rem; }

.posts-list { display: flex; flex-direction: column; }

.post-card {
  display: grid;
  grid-template-columns: 3rem 1fr;
  gap: 1.5rem;
  padding: 2rem 0;
  border-bottom: 1px solid #e5e5e5;
  align-items: start;
}

.post-num {
  font-size: 0.8rem;
  color: #bbb;
  padding-top: 0.25rem;
  font-variant-numeric: tabular-nums;
}

.post-title {
  font-size: 1.3rem;
  font-weight: normal;
  margin-bottom: 0.6rem;
  line-height: 1.3;
}

.post-excerpt {
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 0.75rem;
  line-height: 1.6;
}

.read-link {
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #1a1a1a;
  border-bottom: 1px solid currentColor;
  padding-bottom: 1px;
  transition: color 0.2s;
}
.read-link:hover { color: #c8913a; }
</style>