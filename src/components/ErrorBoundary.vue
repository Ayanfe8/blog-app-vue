<template>
  <div v-if="error" class="error-ui" role="alert">
    <p class="error-icon">✕</p>
    <h2 class="error-title">Something went wrong</h2>
    <p class="error-message">{{ error.message }}</p>
    <div class="error-actions">
      <button class="btn-outline" @click="retry">Try again</button>
      <RouterLink to="/" class="btn-solid">Go home</RouterLink>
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
  return false  // stop the error propagating further up the tree
})

function retry(): void {
  error.value = null  // clear the error → slot renders again
  router.go(0)        // reload the current route fresh
}
</script>

<style scoped>
.error-ui {
  text-align: center;
  padding: 5rem 2rem;
}

.error-icon {
  font-size: 2.5rem;
  color: #aaa;
  margin-bottom: 1.5rem;
}

.error-title {
  font-size: 1.5rem;
  font-weight: normal;
  margin-bottom: 0.75rem;
}

.error-message {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 2rem;
  max-width: 40ch;
  margin-left: auto;
  margin-right: auto;
}

.error-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
}

.btn-outline {
  padding: 0.6rem 1.25rem;
  border: 1px solid #ccc;
  background: none;
  cursor: pointer;
  font-family: inherit;
  border-radius: 3px;
  transition: border-color 0.2s;
}
.btn-outline:hover { border-color: #333; }

.btn-solid {
  display: inline-block;
  padding: 0.6rem 1.25rem;
  background: #1a1a1a;
  color: #fff;
  border-radius: 3px;
  transition: background 0.2s;
}
.btn-solid:hover { background: #333; }
</style>