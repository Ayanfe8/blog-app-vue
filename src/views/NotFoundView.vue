<template>
  <div class="not-found">
    <p class="big-404" aria-hidden="true">404</p>
    <h1 class="nf-title">Page Not Found</h1>
    <p class="nf-body">
      The address
      <code>{{ route.fullPath }}</code>
      doesn't exist in this app.
    </p>
    <RouterLink to="/" class="go-home">← Return to Home</RouterLink>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<style scoped>
.not-found {
  text-align: center;
  padding: 5rem 2rem;
}

.big-404 {
  font-size: clamp(5rem, 20vw, 9rem);
  font-weight: bold;
  color: #eee;
  line-height: 1;
  margin-bottom: 1.5rem;
  user-select: none;
}

.nf-title {
  font-size: 1.75rem;
  font-weight: normal;
  margin-bottom: 1rem;
}

.nf-body {
  color: #666;
  margin-bottom: 2rem;
  font-size: 0.95rem;
}

.nf-body code {
  color: #c8913a;
  background: #fff8ee;
  padding: 0.1em 0.4em;
  border-radius: 3px;
}

.go-home {
  display: inline-block;
  padding: 0.75rem 2rem;
  background: #1a1a1a;
  color: #fff;
  border-radius: 3px;
  font-size: 0.85rem;
  transition: background 0.2s;
}
.go-home:hover { background: #333; }
</style>