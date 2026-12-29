<template>
  <div class="big-stat">
    <div class="stat-value" :style="{ color: colorValue, fontSize: sizeValue }">
      {{ value }}
    </div>
    <div class="stat-label">
      {{ label }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  value: string
  label: string
  color?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const props = withDefaults(defineProps<Props>(), {
  color: 'var(--deep)',
  size: 'md',
})

const colorValue = computed(() => {
  // Handle color token names or hex values
  if (props.color.startsWith('--')) {
    return `var(${props.color})`
  }
  if (props.color.startsWith('#')) {
    return props.color
  }
  return `var(--${props.color})`
})

const sizeValue = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'clamp(56px, 6.4vw, 92px)'
    case 'md':
      return 'clamp(96px, 14vw, 208px)'
    case 'lg':
      return 'clamp(84px, 11.5vw, 172px)'
    case 'xl':
      return 'clamp(96px, 14vw, 208px)'
    default:
      return 'clamp(96px, 14vw, 208px)'
  }
})
</script>

<style scoped>
.big-stat {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.stat-value {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  line-height: 0.9;
  letter-spacing: -0.04em;
  margin: 0;
}

.stat-label {
  font-family: var(--font-family-sans);
  font-size: 18px;
  line-height: 1.6;
  color: var(--body);
  margin: 0;
}
</style>
