<script setup lang="ts">
import ColorBlock from './ColorBlock.vue'
import StoryPhoto from './StoryPhoto.vue'

// Dot data: [x (sales lift %), y (% came back), radius, color]
const dots = [
  { x: 35, y: 41, r: 36, color: '#B23A2A', label: 'Pastelito Verde / 41% came back', prominent: true },
  { x: 180, y: 9, r: 24, color: '#7B5EA7', label: 'Ube Nube / 9% came back', prominent: true },
  { x: 52, y: 25, r: 16, color: '#517545', label: null, prominent: false },
  { x: 55, y: 26, r: 16, color: '#517545', label: null, prominent: false },
  { x: 62, y: 20, r: 16, color: '#517545', label: null, prominent: false },
  { x: 68, y: 24, r: 16, color: '#517545', label: null, prominent: false },
  { x: 72, y: 19, r: 16, color: '#517545', label: null, prominent: false },
  { x: 78, y: 18, r: 16, color: '#517545', label: null, prominent: false },
  { x: 120, y: 15, r: 16, color: '#517545', label: null, prominent: false },
]

// Scale functions
const xScale = (val: number) => (val / 200) * 100 // 0-200 range to 0-100%
const yScale = (val: number) => (val / 40) * 100 // 0-40 range to 0-100%
</script>

<template>
  <ColorBlock id="stick" background="cream">
    <div class="posts-container">
      <div class="posts-chart-wrapper">
        <h3 class="posts-chart-title">New customers who came back within 60 days</h3>

        <div class="posts-chart">
          <!-- Y-axis labels -->
          <div class="posts-y-axis">
            <div class="posts-y-label" style="top: 0%">40%</div>
            <div class="posts-y-label" style="top: 50%">20%</div>
            <div class="posts-y-label" style="top: 100%">0%</div>
          </div>

          <!-- Grid -->
          <svg class="posts-grid" viewBox="0 0 100 100" preserveAspectRatio="none">
            <!-- Faint horizontal gridlines at 0%, 20%, 40% -->
            <line x1="0" y1="100" x2="100" y2="100" stroke="var(--line)" stroke-width="0.5" opacity="0.3" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="var(--line)" stroke-width="0.5" opacity="0.3" />
            <line x1="0" y1="0" x2="100" y2="0" stroke="var(--line)" stroke-width="0.5" opacity="0.3" />
          </svg>

          <!-- Dots -->
          <div class="posts-dots">
            <div
              v-for="(dot, idx) in dots"
              :key="idx"
              class="posts-dot-wrapper"
              :style="{ left: `${xScale(dot.x)}%`, top: `${100 - yScale(dot.y)}%` }"
            >
              <div
                class="posts-dot"
                :style="{ width: `${dot.r * 2}px`, height: `${dot.r * 2}px`, backgroundColor: dot.color }"
              ></div>
              <div v-if="dot.label" class="posts-dot-label">{{ dot.label }}</div>
            </div>
          </div>

          <!-- X-axis labels -->
          <div class="posts-x-axis">
            <div class="posts-x-label" style="left: 0%">+50%</div>
            <div class="posts-x-label" style="left: 50%">+100%</div>
            <div class="posts-x-label" style="left: 100%">+150%</div>
          </div>
        </div>
      </div>

      <div class="posts-content">
        <StoryPhoto photo-key="pastelito-verde" class="posts-photo" />
        <h2 class="posts-headline">The posts that matter are the ones people come back for.</h2>
        <p class="posts-text">The Pastelito Verde lifted sales by only 35%. It then became a permanent top-five item.</p>
      </div>
    </div>
  </ColorBlock>
</template>

<style scoped>
.posts-container {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 3rem;
  align-items: start;
}

@media (max-width: 1024px) {
  .posts-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.posts-chart-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.posts-chart-title {
  font-size: 16px;
  font-weight: var(--font-weight-semibold);
  color: var(--body);
  margin: 0;
}

.posts-chart {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  display: grid;
  grid-template-columns: 60px 1fr;
  grid-template-rows: 1fr 40px;
  gap: 0.5rem;
}

.posts-y-axis {
  grid-column: 1;
  grid-row: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: 13px;
  color: var(--body);
  text-align: right;
  padding-right: 0.5rem;
}

.posts-y-label {
  position: relative;
}

.posts-grid {
  grid-column: 2;
  grid-row: 1;
  width: 100%;
  height: 100%;
}

.posts-dots {
  grid-column: 2;
  grid-row: 1;
  position: relative;
  width: 100%;
  height: 100%;
}

.posts-dot-wrapper {
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.posts-dot {
  border-radius: 50%;
  flex-shrink: 0;
}

.posts-dot-label {
  font-size: 12px;
  color: var(--body);
  white-space: nowrap;
  margin-top: 0.25rem;
}

.posts-x-axis {
  grid-column: 2;
  grid-row: 2;
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--body);
  padding: 0 0.5rem;
}

.posts-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.posts-photo {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.posts-headline {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(28px, 4vw, 48px);
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--deep);
  margin: 0;
}

.posts-text {
  font-size: 16px;
  line-height: 1.6;
  color: var(--body);
  margin: 0;
}

@media (max-width: 768px) {
  .posts-chart {
    aspect-ratio: 2 / 2;
  }

  .posts-photo {
    aspect-ratio: auto;
    max-height: 300px;
  }
}
</style>
