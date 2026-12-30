<script setup lang="ts">
import { ref } from 'vue'
import ColorBlock from './ColorBlock.vue'
import StoryPhoto from './StoryPhoto.vue'

// Dot data: [x (sales lift %), y (% came back), radius (scaled), color]
const dots = [
  { x: 35, y: 41, r: 1.2, color: '#B23A2A', label: 'Pastelito Verde / 41% came back', prominent: true },
  { x: 180, y: 9, r: 0.8, color: '#7B5EA7', label: 'Ube Nube / 9% came back', prominent: true },
  { x: 52, y: 25, r: 0.5, color: '#517545', label: null, prominent: false },
  { x: 55, y: 26, r: 0.5, color: '#517545', label: null, prominent: false },
  { x: 62, y: 20, r: 0.5, color: '#517545', label: null, prominent: false },
  { x: 68, y: 24, r: 0.5, color: '#517545', label: null, prominent: false },
  { x: 72, y: 19, r: 0.5, color: '#517545', label: null, prominent: false },
  { x: 78, y: 18, r: 0.5, color: '#517545', label: null, prominent: false },
  { x: 120, y: 15, r: 0.5, color: '#517545', label: null, prominent: false },
]

// Scale functions (SVG coords)
const xScale = (val: number) => (val / 200) * 100
const yScale = (val: number) => (val / 45) * 100

// Get pixel radius for SVG
const getRadius = (r: number) => r

// Track hovered/focused dot
const hoveredIndex = ref<number | null>(null)

// Tooltip for hovered dot
const getTooltipText = (dot: any) => `${dot.x}% sales lift, ${dot.y}% came back`
</script>

<template>
  <ColorBlock id="stick" background="cream">
    <div class="posts-container">
      <div class="posts-chart-wrapper">
        <div class="posts-chart-graph-title">Sales lift vs. retention</div>

        <div class="posts-chart-container">
          <div class="posts-chart-label">
            <span>New customers who came back within 60 days</span>
          </div>

          <div class="posts-y-axis">
            <span class="posts-y-label">45</span>
            <span class="posts-y-label">22</span>
            <span class="posts-y-label">0</span>
          </div>

          <svg class="posts-chart" viewBox="0 0 100 100" preserveAspectRatio="none">
            <!-- Faint horizontal gridlines -->
            <line x1="0" y1="0" x2="100" y2="0" stroke="var(--line)" stroke-width="0.5" opacity="0.3" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="var(--line)" stroke-width="0.5" opacity="0.3" />
            <line x1="0" y1="100" x2="100" y2="100" stroke="var(--line)" stroke-width="0.5" opacity="0.3" />

            <!-- Dots -->
            <circle
              v-for="(dot, idx) in dots"
              :key="idx"
              :cx="xScale(dot.x)"
              :cy="100 - yScale(dot.y)"
              :r="getRadius(dot.r)"
              :fill="dot.color"
              opacity="0.9"
              class="interactive-dot"
              :class="{ 'is-hovered': hoveredIndex === idx }"
              @mouseenter="hoveredIndex = idx"
              @mouseleave="hoveredIndex = null"
              role="img"
              :aria-label="getTooltipText(dot)"
            />

            <!-- Hover tooltip -->
            <g v-if="hoveredIndex !== null" class="tooltip">
              <text
                :x="xScale(dots[hoveredIndex].x) + 10"
                :y="100 - yScale(dots[hoveredIndex].y) - 10"
                font-size="12"
                fill="var(--deep)"
                font-weight="600"
              >
                {{ dots[hoveredIndex].x }}% lift
              </text>
              <text
                :x="xScale(dots[hoveredIndex].x) + 10"
                :y="100 - yScale(dots[hoveredIndex].y) + 2"
                font-size="12"
                fill="var(--deep)"
                font-weight="600"
              >
                {{ dots[hoveredIndex].y }}% came back
              </text>
            </g>
          </svg>

          <div class="posts-x-axis">
            <span class="posts-x-label">0%</span>
            <span class="posts-x-label">+100%</span>
            <span class="posts-x-label">+200%</span>
          </div>
          <div class="posts-x-axis-label">% Sales lift from post</div>
        </div>

        <!-- Legend below chart -->
        <div class="posts-legend">
          <div class="posts-legend-item">
            <span class="posts-legend-dot" style="background-color: #B23A2A"></span>
            <span>Pastelito Verde / 41% came back</span>
          </div>
          <div class="posts-legend-item">
            <span class="posts-legend-dot" style="background-color: #7B5EA7"></span>
            <span>Ube Nube / 9% came back</span>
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

.posts-chart-graph-title {
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  color: var(--deep);
  margin: 0.5rem 0 0;
}

.posts-chart-container {
  display: grid;
  grid-template-columns: 30px 50px 1fr;
  grid-template-rows: 1fr 30px 25px;
  gap: 0.5rem;
  width: 100%;
  min-height: 300px;
}

.posts-chart-label {
  grid-column: 1;
  grid-row: 1 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--body);
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  text-orientation: mixed;
  line-height: 1.2;
}

.posts-chart-label span {
  word-break: break-word;
  max-width: 20px;
  text-align: center;
}

.posts-y-axis {
  grid-column: 2;
  grid-row: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: 14px;
  color: var(--body);
  text-align: right;
  padding-right: 0.5rem;
  line-height: 1;
}

.posts-y-label {
  display: block;
}

.posts-chart {
  grid-column: 3;
  grid-row: 1;
  width: 100%;
  height: 100%;
  border-left: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.posts-x-axis {
  grid-column: 3;
  grid-row: 2;
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: var(--body);
  padding: 0 0.5rem;
}

.posts-x-axis-label {
  grid-column: 3;
  grid-row: 3;
  font-size: 13px;
  color: var(--body);
  text-align: center;
  margin-top: 0.25rem;
}

.posts-labels {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 13px;
  color: var(--body);
  margin-top: 1rem;
}

.posts-label-item {
  line-height: 1.4;
}

.posts-legend {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  font-size: 14px;
  color: var(--body);
  margin-top: 1rem;
}

.posts-legend-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.posts-legend-dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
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
  .posts-chart-container {
    min-height: 250px;
  }

  .posts-photo {
    aspect-ratio: auto;
    max-height: 300px;
  }
}

.interactive-dot {
  cursor: pointer;
  transition: opacity 0.2s;
}

.interactive-dot:hover,
.interactive-dot.is-hovered {
  opacity: 1 !important;
  filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.3));
}
</style>

