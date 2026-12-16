<template>
  <div class="app-card" :class="{ hoverable }">
    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    hoverable?: boolean;
  }>(),
  {
    hoverable: false,
  }
);
</script>

<style scoped>
.app-card {
  background-color: var(--color-neutral-0);
  border: 1px solid var(--color-neutral-200);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
}

.app-card.hoverable:hover {
  box-shadow: var(--shadow-lg);
  border-color: var(--color-neutral-300);
}
</style>
