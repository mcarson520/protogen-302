<script setup lang="ts">
import ColorBlock from './ColorBlock.vue'

// Line data: latte goes 72% → 58%, pastry stays 65%
const latteData = [
  { x: 0, y: 72, label: '72%' },
  { x: 100, y: 58, label: '58%' }
]

const pastryData = [
  { x: 0, y: 65, label: '65%' },
  { x: 100, y: 65, label: '65%' }
]

const lattePoints = latteData.map(p => `${p.x},${100 - p.y}`).join(' ')
const pastryPoints = pastryData.map(p => `${p.x},${100 - p.y}`).join(' ')
</script>

<template>
  <ColorBlock id="cost" background="mango">
    <div class="cost-container">
      <div class="cost-content">
        <div class="cost-big-number">+85%</div>
        <h2 class="cost-headline">Good matcha costs almost twice what it did. Pastry holds the margin.</h2>
        <p class="cost-description">A kilo went from about $180 in early 2024 to $333 in late 2026. Lattes took the hit. Pastry didn't move.</p>
      </div>

      <div class="cost-chart-wrapper">
        <div class="cost-chart-title">What's left from each sale, after ingredients</div>

        <svg class="cost-chart" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Margin comparison. Latte margin decreased from 72% to 58%. Pastry margin remained stable at 65%.">
          <!-- Latte line (brick, 72% to 58%) -->
          <polyline
            :points="lattePoints"
            fill="none"
            stroke="#B23A2A"
            stroke-width="10"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <!-- Pastry line (forest, 65% to 65%) -->
          <polyline
            :points="pastryPoints"
            fill="none"
            stroke="#2F4A2A"
            stroke-width="10"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>

        <!-- Labels -->
        <div class="cost-labels">
          <div class="cost-label-column cost-label-left">
            <div class="cost-label-item latte-label">Latte: 72%</div>
            <div class="cost-label-item pastry-label">Pastry: 65%</div>
          </div>
          <div class="cost-label-column cost-label-right">
            <div class="cost-label-item latte-label">58%</div>
            <div class="cost-label-item pastry-label">65%</div>
          </div>
        </div>

        <div class="cost-timeline">
          <span class="cost-year">2024</span>
          <span class="cost-year">2026</span>
        </div>
      </div>
    </div>
  </ColorBlock>
</template>

<style scoped>
.cost-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

@media (max-width: 1024px) {
  .cost-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.cost-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cost-big-number {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(96px, 14vw, 208px);
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--deep);
  margin: 0;
}

.cost-headline {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(32px, 4.6vw, 56px);
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--deep);
  margin: 0;
  max-width: 20ch;
}

.cost-description {
  font-size: 16px;
  line-height: 1.6;
  color: var(--deep);
  margin: 0;
  max-width: 52ch;
}

.cost-chart-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cost-chart-title {
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  color: var(--deep);
}

.cost-chart {
  width: 100%;
  height: 240px;
  display: block;
}

.cost-labels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  color: var(--deep);
}

.cost-label-column {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  text-align: left;
}

.cost-label-right {
  text-align: right;
}

.cost-label-item {
  line-height: 1.2;
}

.latte-label {
  color: #B23A2A;
}

.pastry-label {
  color: #2F4A2A;
}

.cost-timeline {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  color: var(--deep);
}

.cost-year {
  text-align: center;
}

.cost-year:first-child {
  text-align: left;
}

.cost-year:last-child {
  text-align: right;
}
</style>
