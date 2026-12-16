<template>
  <button class="app-button" :class="[variant, size]" :disabled="disabled">
    <slot />
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
  }>(),
  {
    variant: 'primary',
    size: 'md',
    disabled: false,
  }
);
</script>

<style scoped>
.app-button {
  font-family: var(--font-family-sans);
  font-weight: var(--font-weight-semibold);
  border: none;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  white-space: nowrap;
}

/* Sizes */
.sm {
  padding: var(--space-2) var(--space-3);
  font-size: var(--font-size-sm);
}

.md {
  padding: var(--space-3) var(--space-4);
  font-size: var(--font-size-base);
}

.lg {
  padding: var(--space-4) var(--space-6);
  font-size: var(--font-size-lg);
}

/* Variants */
.primary {
  background-color: var(--color-primary);
  color: var(--color-neutral-0);
  box-shadow: var(--shadow-sm);
}

.primary:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
  box-shadow: var(--shadow-md);
}

.primary:active:not(:disabled) {
  box-shadow: var(--shadow-sm);
  transform: scale(0.98);
}

.secondary {
  background-color: var(--color-secondary);
  color: var(--color-neutral-0);
  box-shadow: var(--shadow-sm);
}

.secondary:hover:not(:disabled) {
  background-color: var(--color-secondary-dark);
  box-shadow: var(--shadow-md);
}

.secondary:active:not(:disabled) {
  box-shadow: var(--shadow-sm);
  transform: scale(0.98);
}

.outline {
  background-color: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
}

.outline:hover:not(:disabled) {
  background-color: var(--color-primary);
  color: var(--color-neutral-0);
}

.ghost {
  background-color: transparent;
  color: var(--color-primary);
}

.ghost:hover:not(:disabled) {
  background-color: var(--color-neutral-100);
}

/* Disabled state */
.app-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
