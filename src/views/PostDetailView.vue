<template>
  <div>
    <nav class="flex gap-3 mb-12">
      <button @click="router.go(-1)" class="text-xs tracking-widest uppercase px-4 py-2 border border-zinc-300 rounded hover:border-zinc-600 transition-colors">
        ← Previous page
      </button>
      <RouterLink to="/" class="text-xs tracking-widest uppercase px-4 py-2 border border-zinc-300 rounded hover:border-zinc-600 transition-colors">
        ⌂ Home
      </RouterLink>
    </nav>

    <article v-if="post">
      <div class="mb-6">
        <span class="inline-block px-3 py-1 text-xs tracking-widest uppercase border border-zinc-300 rounded text-zinc-700">
          {{ post.slug || post.id.substring(0, 8) }}
        </span>
      </div>

      <h1 class="text-5xl font-normal mb-6 leading-tight max-w-2xl">{{ capitalize(post.title) }}</h1>
      <div class="w-10 h-0.5 bg-amber-600 mb-8"></div>

      <div class="max-w-2xl">
        <p v-for="(para, i) in paragraphs" :key="i" class="text-lg leading-relaxed text-zinc-800 mb-6" :class="{ 'drop-cap': i === 0 }">
          {{ capitalize(para.trim()) }}
        </p>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import type { Post } from '../types/post.ts'

const route  = useRoute()
const router = useRouter()
const post   = ref<Post | null>(null)

const id = route.params.id as string

const res = await fetch(`https://api.oluwasetemi.dev/posts/${id}`)

if (!res.ok) {
  throw new Error(`Post #${id} could not be found.`)
}

post.value = await res.json()

const extras: string[] = [
  'The implications of this perspective reach far beyond the immediate subject, touching on questions about how we interpret meaning and context in everyday life.',
  'What strikes the careful reader is the undercurrent of urgency — an insistence on following the logic wherever it leads, regardless of how comfortable our starting assumptions were.',
]

const paragraphs: string[] = [
  post.value!.content.replace(/\n/g, ' '),
  ...extras,
]

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
</script>

<style scoped>
.drop-cap::first-letter {
  font-size: 3.75rem;
  float: left;
  line-height: 0.7;
  margin: 0.06em 0.1em 0 0;
  color: rgb(217, 119, 6);
}
</style>