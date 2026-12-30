<script setup lang="ts">
import ColorBlock from './ColorBlock.vue'
import StoryPhoto from './StoryPhoto.vue'

// Data points for the area charts
// Regular week (forest): 100 → 72 → 58 → 46 (months 0, 3, 6, 12)
// Viral week (guava): 100 → 35 → 18 → 11 (months 0, 3, 6, 12)

const monthLabels = ['First visit', '6 months', '1 year']

// Generate points for areas
const regularWeekPoints = [
  { x: 0, y: 100 },
  { x: 25, y: 72 },
  { x: 50, y: 58 },
  { x: 100, y: 46 }
]

const viralWeekPoints = [
  { x: 0, y: 100 },
  { x: 25, y: 35 },
  { x: 50, y: 18 },
  { x: 100, y: 11 }
]

// Generate SVG polygon points
const regularPolygon = [
  ...regularWeekPoints.map(p => `${p.x},${100 - p.y}`),
  `100,100`,
  `0,100`
].join(' ')

const viralPolygon = [
  ...viralWeekPoints.map(p => `${p.x},${100 - p.y}`),
  `100,100`,
  `0,100`
].join(' ')
</script>

<template>
  <ColorBlock id="phase" background="matcha">
    <div class="phase-container">
      <div class="phase-content">
        <h2 class="phase-headline">The hype faded. Our regulars didn't.</h2>

        <div class="phase-numbers">
          <div class="phase-stat">
            <div class="phase-value" style="color: var(--deep)">46%</div>
            <div class="phase-label">of people who first came in a regular week still buy a year later</div>
          </div>
          <div class="phase-stat">
            <div class="phase-value" style="color: #8F2A1C">11%</div>
            <div class="phase-label">of people who first came in a viral week do</div>
          </div>
        </div>

        <svg class="phase-graph" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Retention comparison. Regular week customers decline from 100% at first visit to 46% after one year. Viral week customers decline more steeply to 11%.">
          <!-- Regular week area (forest, behind) -->
          <polygon :points="regularPolygon" fill="#2F4A2A" opacity="0.7" />

          <!-- Viral week area (guava, in front with forest outline) -->
          <polygon :points="viralPolygon" fill="#F5B5A8" opacity="0.9" />
          <polyline :points="viralWeekPoints.map(p => `${p.x},${100 - p.y}`).join(' ')" fill="none" stroke="#2F4A2A" stroke-width="3" />

          <!-- Y-axis (100%) -->
          <line x1="0" y1="0" x2="100" y2="0" stroke="var(--deep)" stroke-width="1" opacity="0.3" />
        </svg>

        <!-- Legend and labels -->
        <div class="phase-legend">
          <div class="phase-legend-item">
            <span class="phase-legend-label" style="background-color: #2F4A2A">Regular week</span>
          </div>
          <div class="phase-legend-item">
            <span class="phase-legend-label" style="background-color: #F5B5A8">Viral week</span>
          </div>
        </div>

        <div class="phase-timeline">
          <span v-for="(label, idx) in monthLabels" :key="idx" class="phase-time-label">{{ label }}</span>
        </div>
      </div>

      <div class="phase-photo-wrapper">
        <StoryPhoto photo-key="whisk" class="phase-photo" />
      </div>
    </div>
  </ColorBlock>
</template>

<style scoped>
.phase-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

@media (max-width: 1024px) {
  .phase-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.phase-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.phase-headline {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(32px, 5vw, 56px);
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--deep);
  margin: 0;
  max-width: 15ch;
}

.phase-numbers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

@media (max-width: 768px) {
  .phase-numbers {
    grid-template-columns: 1fr;
  }
}

.phase-stat {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.phase-value {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(84px, 9.5vw, 144px);
  line-height: 0.9;
  letter-spacing: -0.04em;
  margin: 0;
}

.phase-label {
  font-size: 16px;
  line-height: 1.6;
  color: var(--deep);
  margin: 0;
  max-width: 30ch;
}

.phase-graph {
  display: block;
  width: 100%;
  height: 240px;
  margin: 1rem 0;
}

.phase-legend {
  display: flex;
  gap: 2rem;
  font-size: 14px;
}

.phase-legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.phase-legend-label {
  display: inline-block;
  width: 16px;
  height: 16px;
  border-radius: 2px;
  color: transparent;
  font-size: 12px;
}

.phase-timeline {
  display: grid;
  grid-template-columns: 0 1fr 1fr;
  gap: 0;
  font-size: 14px;
  color: var(--deep);
  margin-top: 1rem;
  position: relative;
}

.phase-time-label {
  text-align: center;
}

.phase-time-label:first-child {
  position: absolute;
  left: 0;
  transform: translateX(-50%);
}

.phase-photo-wrapper {
  min-height: clamp(420px, 54vw, 860px);
  overflow: hidden;
}

.phase-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@media (max-width: 1024px) {
  .phase-photo-wrapper {
    min-height: 400px;
  }
}
</style>
