<template>
  <div class="chip" :class="[variant, { removable }]">
    <span class="chip-label">{{ label }}</span>
    <button v-if="removable" class="chip-remove" @click="$emit('remove')" aria-label="Remove">
      ×
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
  removable?: boolean;
}>();

defineEmits<{
  remove: [];
}>();
</script>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-full);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  background-color: var(--color-neutral-100);
  color: var(--color-neutral-700);
  border: 1px solid var(--color-neutral-200);
  transition: all var(--transition-fast);
}

.chip.primary {
  background-color: var(--color-primary-light);
  color: var(--color-neutral-0);
  border-color: var(--color-primary);
}

.chip.success {
  background-color: var(--color-success-light);
  color: var(--color-neutral-0);
  border-color: var(--color-success);
}

.chip.warning {
  background-color: var(--color-warning-light);
  color: var(--color-neutral-0);
  border-color: var(--color-warning);
}

.chip.error {
  background-color: var(--color-error-light);
  color: var(--color-neutral-0);
  border-color: var(--color-error);
}

.chip-label {
  white-space: nowrap;
}

.chip-remove {
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  font-size: var(--font-size-lg);
  line-height: 1;
  padding: 0;
  margin: 0;
  opacity: 0.7;
  transition: opacity var(--transition-fast);
}

.chip-remove:hover {
  opacity: 1;
}

.chip.removable {
  padding-right: var(--space-2);
}
</style>
