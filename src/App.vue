<script setup lang="ts">
import { ref } from 'vue'
import AppButton from './components/ui/AppButton.vue'
import AppCard from './components/ui/AppCard.vue'
import StatTile from './components/ui/StatTile.vue'
import Chip from './components/ui/Chip.vue'
import ToggleGroup from './components/ui/ToggleGroup.vue'
import RangeSlider from './components/ui/RangeSlider.vue'

const selectedView = ref<'chart' | 'table'>('chart')
const sliderValue = ref(50)
</script>

<template>
  <main class="app-container">
    <section class="hero">
      <h1>Matchita Data Story</h1>
      <p>A data visualization showcase built with Vue 3, Vite, and Chart.js</p>
    </section>

    <section class="stats">
      <StatTile label="Total Revenue" value="$125,480" :change="12" />
      <StatTile label="Users" value="4,281" :change="-5" />
      <StatTile label="Conversion Rate" value="3.24%" :change="8" />
      <StatTile label="Avg Order Value" value="$87.50" :change="3" />
    </section>

    <AppCard class="controls">
      <h2>Controls & Components</h2>
      <div class="control-group">
        <label>View:</label>
        <ToggleGroup
          :options="[
            { label: 'Chart', value: 'chart' },
            { label: 'Table', value: 'table' },
          ]"
          v-model="selectedView"
        />
      </div>

      <div class="control-group">
        <label>Adjust Range:</label>
        <RangeSlider v-model="sliderValue" :min="0" :max="100" show-value />
      </div>

      <div class="control-group">
        <label>Tags:</label>
        <div class="chip-group">
          <Chip label="Data" variant="primary" />
          <Chip label="Visualization" variant="success" />
          <Chip label="Vue 3" variant="accent" removable @remove="() => {}" />
        </div>
      </div>

      <div class="button-group">
        <AppButton variant="primary" size="md">Primary Action</AppButton>
        <AppButton variant="secondary" size="md">Secondary Action</AppButton>
        <AppButton variant="outline" size="md">Outline Button</AppButton>
        <AppButton variant="ghost" size="sm">Ghost Button</AppButton>
      </div>
    </AppCard>

    <AppCard class="content">
      <h2>Getting Started</h2>
      <p>
        This project is scaffolded with Vue 3, Vite, TypeScript, and a comprehensive design system.
        All UI components use CSS variables for consistent theming and can be easily customized.
      </p>
      <p>
        Check out the <code>src/components/ui</code> folder to see the available base components,
        and <code>src/styles/tokens.css</code> for all design tokens.
      </p>
    </AppCard>
  </main>
</template>

<style scoped>
.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-6) var(--space-4);
}

.hero {
  text-align: center;
  margin-bottom: var(--space-20);
}

.hero h1 {
  margin-bottom: var(--space-4);
}

.hero p {
  font-size: var(--font-size-lg);
  color: var(--color-neutral-600);
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-6);
  margin-bottom: var(--space-16);
}

.controls {
  margin-bottom: var(--space-12);
}

.control-group {
  margin-bottom: var(--space-6);
}

.control-group label {
  display: block;
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--space-3);
  color: var(--color-neutral-700);
}

.chip-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.content {
  margin-bottom: var(--space-12);
}

.content code {
  background-color: var(--color-neutral-100);
  padding: 0 var(--space-2);
  border-radius: var(--radius-md);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-sm);
  color: var(--color-secondary);
}
</style>

