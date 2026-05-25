<template>
  <div>
    <nav class="back-nav">
      <button class="btn-back" @click="router.go(-1)">← Previous page</button>
      <RouterLink to="/" class="btn-back">⌂ Home</RouterLink>
    </nav>

    <article v-if="post">
      <div class="post-meta">
        <span class="badge">Issue {{ String(post.id).padStart(2, '0') }}</span>
        <span class="badge muted">Author {{ post.userId }}</span>
      </div>

      <h1 class="detail-title">{{ capitalize(post.title) }}</h1>
      <div class="divider"></div>

      <div class="detail-body">
        <p v-for="(para, i) in paragraphs" :key="i">
          {{ capitalize(para.trim()) }}
        </p>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, useRoute, useRouter } from 'vue-router'
import type { Post } from '../types/post.ts'

const route  = useRoute()
const router = useRouter()

const id = route.params.id as string

if (!id || isNaN(Number(id)) || Number(id) < 1 || Number(id) > 100) {
  router.replace('/this-does-not-exist')
}

const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)

if (!res.ok) {
  throw new Error(`Post #${id} could not be found.`)
}

const post: Post = await res.json()

if (!post?.id) {
  router.replace('/this-does-not-exist')
}

const extras: string[] = [
  'The implications of this perspective reach far beyond the immediate subject, touching on questions about how we interpret meaning and context in everyday life.',
  'What strikes the careful reader is the undercurrent of urgency — an insistence on following the logic wherever it leads, regardless of how comfortable our starting assumptions were.',
]

const paragraphs: string[] = [
  post.body.replace(/\n/g, ' '),
  ...extras,
]

// ── Helpers ──────────────────────────────────────────────────────────────────

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
</script>

<style scoped>
.back-nav {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 3rem;
}

.btn-back {
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 0.5rem 1rem;
  border: 1px solid #ccc;
  background: none;
  cursor: pointer;
  font-family: inherit;
  border-radius: 2px;
  color: #555;
  transition: all 0.2s;
}
.btn-back:hover { border-color: #333; color: #1a1a1a; }

.post-meta {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.badge {
  font-size: 0.65rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  padding: 0.3rem 0.75rem;
  border: 1px solid #c8913a;
  color: #c8913a;
  border-radius: 2px;
}
.badge.muted { border-color: #ccc; color: #888; }

.detail-title {
  font-size: 2.5rem;
  font-weight: normal;
  line-height: 1.2;
  max-width: 22ch;
  margin-bottom: 1.75rem;
}

.divider {
  width: 2.5rem;
  height: 2px;
  background: #c8913a;
  margin-bottom: 2.5rem;
}

.detail-body {
  font-size: 1.05rem;
  line-height: 1.9;
  max-width: 62ch;
  color: #333;
}

.detail-body p { margin-bottom: 1.75rem; }

.detail-body p:first-of-type::first-letter {
  font-size: 3.75rem;
  float: left;
  line-height: 0.7;
  margin: 0.06em 0.1em 0 0;
  color: #c8913a;
}
</style>