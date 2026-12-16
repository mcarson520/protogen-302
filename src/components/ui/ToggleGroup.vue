<template>
  <div class="toggle-group">
    <button
      v-for="option in options"
      :key="option.value"
      class="toggle-btn"
      :class="{ active: modelValue === option.value }"
      @click="$emit('update:modelValue', option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
export interface ToggleOption {
  label: string;
  value: string | number;
}

defineProps<{
  options: ToggleOption[];
  modelValue: string | number;
}>();

defineEmits<{
  'update:modelValue': [value: string | number];
}>();
</script>

<style scoped>
.toggle-group {
  display: inline-flex;
  gap: var(--space-1);
  padding: var(--space-1);
  background-color: var(--color-neutral-100);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-neutral-200);
}

.toggle-btn {
  padding: var(--space-2) var(--space-4);
  border: none;
  background-color: transparent;
  color: var(--color-neutral-600);
  font-weight: var(--font-weight-medium);
  font-size: var(--font-size-sm);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.toggle-btn:hover {
  color: var(--color-neutral-900);
}

.toggle-btn.active {
  background-color: var(--color-neutral-0);
  color: var(--color-primary);
  box-shadow: var(--shadow-sm);
}
</style>
