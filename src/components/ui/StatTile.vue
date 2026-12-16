<template>
  <div class="stat-tile">
    <div class="stat-label">{{ label }}</div>
    <div class="stat-value">{{ value }}</div>
    <div v-if="change" class="stat-change" :class="getChangeType(change)">
      <span class="change-icon">{{ getChangeType(change) === 'up' ? '↑' : '↓' }}</span>
      {{ Math.abs(change) }}%
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    value: string | number
    change?: number
  }>(),
  {
    change: undefined,
  }
)

const getChangeType = (change: number | undefined) => {
  if (!change) return 'neutral'
  return change > 0 ? 'up' : 'down'
}
</script>

<style scoped>
.stat-tile {
  background: linear-gradient(135deg, var(--color-primary-light), var(--color-primary));
  color: var(--color-neutral-0);
  padding: var(--space-6);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
}

.stat-label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  opacity: 0.9;
  margin-bottom: var(--space-2);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-value {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  margin-bottom: var(--space-3);
}

.stat-change {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  display: flex;
  align-items: center;
  gap: var(--space-1);
  opacity: 0.9;
}

.stat-change.up {
  color: #86efac;
}

.stat-change.down {
  color: #fca5a5;
}

.change-icon {
  display: inline-block;
}
</style>
