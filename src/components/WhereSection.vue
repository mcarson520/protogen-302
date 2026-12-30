<script setup lang="ts">
import { ref, computed } from 'vue'
import ColorBlock from './ColorBlock.vue'

interface Location {
  name: string
  row: number
  col: number
  share: number
  hasShop: boolean
  isTarget: boolean // South Miami or Coconut Grove
  regularsScore: number
  buzzScore: number
  rentScore: number
  compScore: number
}

const locations: Location[] = [
  { name: 'Aventura', row: 1, col: 4, share: 5, hasShop: false, isTarget: false, regularsScore: 5, buzzScore: 6, rentScore: 3, compScore: 3 },
  { name: 'Little River', row: 2, col: 3, share: 18, hasShop: true, isTarget: false, regularsScore: 18, buzzScore: 15, rentScore: 7, compScore: 6 },
  { name: 'North Beach', row: 2, col: 4, share: 5, hasShop: false, isTarget: false, regularsScore: 4, buzzScore: 4, rentScore: 6, compScore: 5 },
  { name: 'Doral', row: 3, col: 1, share: 4, hasShop: false, isTarget: false, regularsScore: 3, buzzScore: 10, rentScore: 6, compScore: 5 },
  { name: 'Wynwood', row: 3, col: 3, share: 10, hasShop: true, isTarget: false, regularsScore: 10, buzzScore: 9, rentScore: 8, compScore: 7 },
  { name: 'Miami Beach', row: 3, col: 4, share: 6, hasShop: true, isTarget: false, regularsScore: 6, buzzScore: 8, rentScore: 7, compScore: 6 },
  { name: 'Coral Gables', row: 4, col: 2, share: 16, hasShop: true, isTarget: false, regularsScore: 16, buzzScore: 12, rentScore: 5, compScore: 8 },
  { name: 'Brickell', row: 4, col: 3, share: 13, hasShop: true, isTarget: false, regularsScore: 13, buzzScore: 11, rentScore: 6, compScore: 7 },
  { name: 'Kendall', row: 5, col: 1, share: 4, hasShop: false, isTarget: false, regularsScore: 4, buzzScore: 3, rentScore: 9, compScore: 8 },
  { name: 'South Miami', row: 5, col: 2, share: 8, hasShop: false, isTarget: true, regularsScore: 8, buzzScore: 5, rentScore: 7, compScore: 6 },
  { name: 'Coconut Grove', row: 5, col: 3, share: 11, hasShop: false, isTarget: true, regularsScore: 10, buzzScore: 5, rentScore: 4, compScore: 7 },
]

// Sliders
const regulars = ref(40)
const buzz = ref(20)
const rent = ref(20)
const competition = ref(20)

// Calculate scores
const scores = computed(() => {
  return locations.map(loc => {
    const totalWeight = regulars.value + buzz.value + rent.value + competition.value
    if (totalWeight === 0) {
      return { ...loc, score: 0 }
    }
    const score = (
      (loc.regularsScore * regulars.value +
       loc.buzzScore * buzz.value +
       loc.rentScore * rent.value +
       loc.compScore * competition.value) / totalWeight
    ) / 10
    return { ...loc, score }
  })
})

// Sorted by score
const ranked = computed(() => {
  return [...scores.value].sort((a, b) => b.score - a.score)
})

// Message logic
const message = computed(() => {
  if (regulars.value + buzz.value + rent.value + competition.value === 0) {
    return 'Move a slider to rank the neighborhoods.'
  }
  const first = ranked.value[0]
  if (first.name === 'Coconut Grove') {
    return 'Coconut Grove leads because the regulars are already there.'
  }
  if (first.name === 'Doral') {
    return 'Doral wins on buzz, but buzz-led shops have the lowest repeat rate.'
  }
  return `${first.name} comes out on top with these weights.`
})

// Get radius for bubble (share area -> radius)
const getRadius = (share: number) => {
  const maxShare = 18
  const maxRadius = 78
  return (Math.sqrt(share) / Math.sqrt(maxShare)) * (maxRadius / 2)
}

// Reset sliders
const reset = () => {
  regulars.value = 40
  buzz.value = 20
  rent.value = 20
  competition.value = 20
}
</script>

<template>
  <ColorBlock id="where" background="cream">
    <div class="where-container">
      <!-- Left: Bubble Map -->
      <div class="where-left">
        <div class="where-big-number">1 in 5</div>
        <p class="where-description">loyalty members live in Coconut Grove or South Miami. There is no shop within 15 minutes.</p>

        <!-- Bubble Map Grid -->
        <div class="bubble-grid">
          <div v-for="loc in locations" :key="loc.name" class="bubble-cell" :style="{ gridColumn: loc.col, gridRow: loc.row }">
            <div class="bubble-wrapper">
              <div
                class="bubble"
                :class="{ 'has-shop': loc.hasShop, 'is-target': loc.isTarget, 'no-shop': !loc.hasShop && !loc.isTarget }"
                :style="{ width: `${getRadius(loc.share) * 2}px`, height: `${getRadius(loc.share) * 2}px` }"
              >
                <div v-if="loc.hasShop || loc.isTarget" class="bubble-inner">
                  <div class="bubble-name" :class="{ bold: loc.isTarget }">{{ loc.name }}</div>
                  <div class="bubble-share">{{ loc.share }}%</div>
                </div>
              </div>
              <div v-if="!loc.hasShop && !loc.isTarget" class="bubble-label">
                <div class="label-name">{{ loc.name }}</div>
                <div class="label-share">{{ loc.share }}%</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Legend -->
        <div class="bubble-legend">
          <div class="legend-item">
            <span class="legend-dot forest"></span>
            <span>Has a shop</span>
          </div>
          <div class="legend-item">
            <span class="legend-dot brick"></span>
            <span>Target area (no shop yet)</span>
          </div>
          <div class="legend-item">
            <span class="legend-dot ring"></span>
            <span>Other location</span>
          </div>
        </div>
      </div>

      <!-- Right: Interactive Ranking -->
      <div class="where-right">
        <div class="ranking-panel">
          <div class="ranking-title">Weigh it yourself</div>
          <p class="ranking-subtitle">Decide what matters most and the ranking updates.</p>

          <!-- Sliders -->
          <div class="sliders">
            <div class="slider-group">
              <div class="slider-label">
                <span>Regulars</span>
                <span class="slider-value">{{ regulars }}</span>
              </div>
              <input v-model.number="regulars" type="range" min="0" max="100" class="slider" />
            </div>
            <div class="slider-group">
              <div class="slider-label">
                <span>Social buzz</span>
                <span class="slider-value">{{ buzz }}</span>
              </div>
              <input v-model.number="buzz" type="range" min="0" max="100" class="slider" />
            </div>
            <div class="slider-group">
              <div class="slider-label">
                <span>Low rent</span>
                <span class="slider-value">{{ rent }}</span>
              </div>
              <input v-model.number="rent" type="range" min="0" max="100" class="slider" />
            </div>
            <div class="slider-group">
              <div class="slider-label">
                <span>Low competition</span>
                <span class="slider-value">{{ competition }}</span>
              </div>
              <input v-model.number="competition" type="range" min="0" max="100" class="slider" />
            </div>
          </div>

          <!-- Bars or message -->
          <div v-if="regulars + buzz + rent + competition > 0" class="ranking-bars">
            <div v-for="(item, idx) in ranked" :key="item.name" class="bar-row" :class="{ 'is-first': idx === 0 }">
              <span class="bar-rank">{{ idx + 1 }}</span>
              <div class="bar-fill" :style="{ width: `${(item.score / ranked[0].score) * 100}%` }"></div>
              <span class="bar-name">{{ item.name }}</span>
              <span class="bar-score">{{ item.score.toFixed(1) }}</span>
            </div>
          </div>
          <div v-else class="ranking-message">{{ message }}</div>

          <!-- Message -->
          <div v-if="regulars + buzz + rent + competition > 0" class="ranking-conclusion">
            {{ message }}
          </div>

          <!-- Reset Button -->
          <button v-if="regulars + buzz + rent + competition > 0" @click="reset" class="reset-button">Reset</button>
        </div>
      </div>
    </div>
  </ColorBlock>
</template>

<style scoped>
.where-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

@media (max-width: 1024px) {
  .where-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.where-left {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.where-big-number {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(84px, 9.5vw, 144px);
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--brick);
  margin: 0;
}

.where-description {
  font-size: 16px;
  line-height: 1.6;
  color: var(--body);
  margin: 0;
  max-width: 52ch;
}

.bubble-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(5, 1fr);
  gap: 1.5rem;
  min-height: 400px;
}

.bubble-cell {
  display: flex;
  align-items: center;
  justify-content: center;
}

.bubble-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.bubble {
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bubble.has-shop {
  background-color: var(--forest);
}

.bubble.is-target {
  background-color: var(--brick);
}

.bubble.no-shop {
  background-color: transparent;
  border: 2px solid #6B6A58;
}

.bubble-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--white);
  text-align: center;
  padding: 0.5rem;
}

.bubble-name {
  font-size: 12px;
  font-weight: var(--font-weight-semibold);
  line-height: 1.2;
}

.bubble-name.bold {
  font-weight: var(--font-weight-bold);
}

.bubble-share {
  font-size: 11px;
  opacity: 0.9;
}

.bubble-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  text-align: center;
}

.label-name {
  font-size: 12px;
  font-weight: var(--font-weight-semibold);
  color: var(--body);
}

.label-share {
  font-size: 11px;
  color: var(--line);
}

.bubble-legend {
  display: flex;
  gap: 1.5rem;
  font-size: 13px;
  color: var(--body);
  margin-top: 1rem;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.legend-dot {
  display: inline-block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-dot.forest {
  background-color: var(--forest);
}

.legend-dot.brick {
  background-color: var(--brick);
}

.legend-dot.ring {
  background-color: transparent;
  border: 2px solid #6B6A58;
}

.where-right {
  display: flex;
  flex-direction: column;
}

.ranking-panel {
  background-color: var(--pale);
  padding: 2rem;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.ranking-title {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: 24px;
  line-height: 1.1;
  color: var(--deep);
  margin: 0;
}

.ranking-subtitle {
  font-size: 14px;
  line-height: 1.6;
  color: var(--body);
  margin: 0;
}

.sliders {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.slider-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.slider-label {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  color: var(--body);
}

.slider-value {
  color: var(--forest);
  font-weight: var(--font-weight-bold);
}

.slider {
  width: 100%;
  height: 6px;
  -webkit-appearance: none;
  appearance: none;
  background: linear-gradient(to right, var(--matcha) 0%, var(--forest) 100%);
  border-radius: 3px;
  outline: none;
  min-height: 44px;
  cursor: pointer;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  background-color: var(--forest);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  background-color: var(--forest);
  border-radius: 50%;
  cursor: pointer;
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.ranking-bars {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.bar-row {
  display: grid;
  grid-template-columns: 20px 1fr auto auto;
  gap: 0.75rem;
  align-items: center;
  min-height: 32px;
  padding: 0.5rem 0;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.5);
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}

.bar-row.is-first {
  background-color: var(--brick);
  color: var(--white);
}

.bar-rank {
  font-weight: var(--font-weight-bold);
  font-size: 12px;
  text-align: center;
}

.bar-row.is-first .bar-rank {
  color: var(--white);
}

.bar-fill {
  display: none;
}

.bar-name {
  font-weight: var(--font-weight-semibold);
  font-size: 14px;
  color: var(--body);
}

.bar-row.is-first .bar-name {
  color: var(--white);
  font-weight: var(--font-weight-bold);
}

.bar-score {
  font-size: 13px;
  color: var(--line);
}

.bar-row.is-first .bar-score {
  color: rgba(255, 255, 255, 0.9);
}

.ranking-message {
  font-size: 16px;
  line-height: 1.6;
  color: var(--body);
  text-align: center;
  padding: 2rem 0;
  font-weight: var(--font-weight-semibold);
}

.ranking-conclusion {
  font-size: 14px;
  line-height: 1.6;
  color: var(--body);
  padding: 1rem;
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 4px;
}

.reset-button {
  align-self: flex-start;
  padding: 0.75rem 1.5rem;
  background-color: var(--forest);
  color: var(--white);
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  min-height: 44px;
  transition: background-color 0.2s;
}

.reset-button:hover {
  background-color: var(--deep);
}

.reset-button:focus-visible {
  outline: 3px solid var(--deep);
  outline-offset: 2px;
  box-shadow: 0 0 0 7px white;
}
</style>
