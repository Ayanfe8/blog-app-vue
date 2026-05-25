<template>
  <div class="spinner-wrap" role="status" aria-live="polite">
    <div class="spinner"></div>
    <p class="spinner-label">Loading…</p>
  </div>
</template>

<style scoped>
.spinner-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  gap: 1rem;
}

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid #ddd;
  border-top-color: #1a1a1a;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.spinner-label {
  font-size: 0.85rem;
  color: #999;
  letter-spacing: 0.1em;
}
</style>