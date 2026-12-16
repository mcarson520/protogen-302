<template>
  <div class="range-slider">
    <input
      type="range"
      class="slider-input"
      :min="min"
      :max="max"
      :step="step"
      :value="modelValue"
      @input="$emit('update:modelValue', Number(($event.target as HTMLInputElement).value))"
    />
    <div class="slider-track">
      <div class="slider-fill" :style="{ width: `${((modelValue - min) / (max - min)) * 100}%` }" />
    </div>
    <div v-if="showValue" class="slider-value">{{ modelValue }}</div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: number;
    min?: number;
    max?: number;
    step?: number;
    showValue?: boolean;
  }>(),
  {
    min: 0,
    max: 100,
    step: 1,
    showValue: false,
  }
);

defineEmits<{
  'update:modelValue': [value: number];
}>();
</script>

<style scoped>
.range-slider {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
}

.slider-input {
  position: absolute;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  z-index: 5;
}

.slider-track {
  position: relative;
  flex: 1;
  height: 6px;
  background-color: var(--color-neutral-200);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.slider-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary-light), var(--color-primary));
  border-radius: var(--radius-full);
  transition: width var(--transition-fast);
}

.slider-value {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary);
  min-width: 40px;
  text-align: center;
}

/* Webkit slider thumb styling */
.slider-input::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  cursor: pointer;
  box-shadow: var(--shadow-md);
  border: none;
  position: relative;
  z-index: 10;
  transition: all var(--transition-fast);
}

.slider-input::-webkit-slider-thumb:hover {
  box-shadow: var(--shadow-lg);
  transform: scale(1.1);
}

/* Firefox slider thumb styling */
.slider-input::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  cursor: pointer;
  box-shadow: var(--shadow-md);
  border: none;
  transition: all var(--transition-fast);
}

.slider-input::-moz-range-thumb:hover {
  box-shadow: var(--shadow-lg);
  transform: scale(1.1);
}

/* Firefox track styling */
.slider-input::-moz-range-track {
  background: none;
  border: none;
}
</style>
