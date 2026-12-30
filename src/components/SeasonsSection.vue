<template>
  <ColorBlock id="seasons" background="cream">
    <div class="seasons-header">
      <h2 class="seasons-headline">Miami has three seasons: tourist, heat and storm.</h2>
      <p class="seasons-description">When the heat arrives, iced drinks climb and the pastry case slows down. The menu should follow the calendar, not the algorithm. Tap a month to see it.</p>
    </div>

    <div class="seasons-photo-wrapper">
      <StoryPhoto photo-key="seasons" class="seasons-photo" />
    </div>

    <div class="seasons-panel">
      <!-- Season bars -->
      <div class="season-bars-container">
        <div v-for="season in getSeasonBars()" :key="season.name" class="season-bar-row">
          <span class="season-name">{{ season.name }}</span>
          <div class="bars-track">
            <div
              v-for="segment in season.segments"
              :key="`${season.name}-${segment.start}`"
              class="season-bar"
              :style="{
                gridColumn: `${segment.start + 1} / span ${segment.span}`,
                backgroundColor: season.color
              }"
            ></div>
          </div>
        </div>
      </div>

      <!-- Color heatmap rows -->
      <div class="seasons-row heatmap-row">
        <div class="month-column" v-for="idx in 12" :key="`iced-${idx - 1}`">
          <div class="color-square" :style="{ backgroundColor: getIcedColor(idx - 1), borderColor: 'var(--deep)' }" :title="`${seasonsData.icedDrinksShare[idx - 1]}% iced`"></div>
        </div>
      </div>

      <div class="seasons-row heatmap-row">
        <div class="month-column" v-for="idx in 12" :key="`pastry-${idx - 1}`">
          <div class="color-square" :style="{ backgroundColor: getPastryColor(idx - 1), borderColor: 'var(--deep)' }" :title="`${seasonsData.pastrySales[idx - 1]}% pastry`"></div>
        </div>
      </div>

      <!-- Month buttons -->
      <div class="seasons-row month-buttons">
        <button
          v-for="idx in 12"
          :key="`month-${idx - 1}`"
          class="month-button"
          :class="{ active: selectedMonth === idx - 1 }"
          @click="selectedMonth = idx - 1"
          @keydown.arrow-left="selectedMonth = (selectedMonth - 1 + 12) % 12"
          @keydown.arrow-right="selectedMonth = (selectedMonth + 1) % 12"
          :aria-pressed="selectedMonth === idx - 1"
        >
          {{ isMobile ? seasonsData.months[idx - 1].charAt(0) : seasonsData.months[idx - 1] }}
        </button>
      </div>

      <!-- Readout -->
      <div class="seasons-readout">
        <div class="readout-month">
          {{ seasonsData.monthsFull[selectedMonth] }}
        </div>
        <div class="readout-stat">
          <div class="readout-value">{{ seasonsData.icedDrinksShare[selectedMonth] }}%</div>
          <div class="readout-description">of drinks are iced <span class="readout-hint">(top row, darker is more)</span></div>
        </div>
        <div class="readout-stat">
          <div class="readout-value">{{ pastrySalesReadout }}%</div>
          <div class="readout-description">pastry sales vs an average month <span class="readout-hint">(bottom row)</span></div>
        </div>
      </div>
    </div>
  </ColorBlock>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import ColorBlock from './ColorBlock.vue'
import StoryPhoto from './StoryPhoto.vue'
import { seasonsData } from '../data/seasons'

const selectedMonth = ref(6) // July
const isMobile = ref(false)

const seasonColors: Record<string, string> = {
  Tourist: '#3FA5A5',
  Heat: '#7A4300',
  Storm: '#2C5F72'
}

onMounted(() => {
  isMobile.value = window.innerWidth < 768
  window.addEventListener('resize', () => {
    isMobile.value = window.innerWidth < 768
  })
})

const pastrySalesReadout = computed((): string => {
  const sales = seasonsData.pastrySales[selectedMonth.value]
  const diff = sales - 100
  return diff > 0 ? `+${diff}` : `${diff}`
})

const getSeasonBars = () => {
  return seasonsData.seasons.map(season => {
    const segments: Array<{ start: number; span: number }> = []
    const months = Array.from(season.months)

    // Sort months to find continuous segments
    const sorted = [...months].sort((a, b) => a - b)
    let start = sorted[0]
    let span = 1

    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i] === sorted[i - 1] + 1) {
        span++
      } else {
        segments.push({ start, span })
        start = sorted[i]
        span = 1
      }
    }
    segments.push({ start, span })

    return {
      name: season.name,
      color: seasonColors[season.name],
      segments
    }
  })
}

const getIcedColor = (monthIdx: number): string => {
  const share = seasonsData.icedDrinksShare[monthIdx]
  const ratio = share / 100
  // Gradient from pale to forest
  const pale = { r: 228, g: 237, b: 211 } // E4EDD3
  const forest = { r: 47, g: 74, b: 42 } // 2F4A2A

  const r = Math.round(pale.r + (forest.r - pale.r) * ratio)
  const g = Math.round(pale.g + (forest.g - pale.g) * ratio)
  const b = Math.round(pale.b + (forest.b - pale.b) * ratio)

  return `rgb(${r}, ${g}, ${b})`
}

const getPastryColor = (monthIdx: number): string => {
  const sales = seasonsData.pastrySales[monthIdx]
  // Map 80-120 range to 0-1 (100 is center)
  const ratio = Math.max(0, Math.min(1, (sales - 80) / 40))

  // Gradient from #FDF0E8 to brick #B23A2A
  const light = { r: 253, g: 240, b: 232 } // FDF0E8
  const brick = { r: 178, g: 58, b: 42 } // B23A2A

  const r = Math.round(light.r + (brick.r - light.r) * ratio)
  const g = Math.round(light.g + (brick.g - light.g) * ratio)
  const b = Math.round(light.b + (brick.b - light.b) * ratio)

  return `rgb(${r}, ${g}, ${b})`
}
</script>

<style scoped>
.seasons-header {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: flex-end;
  margin-bottom: 2rem;
}

@media (max-width: 768px) {
  .seasons-header {
    grid-template-columns: 1fr;
    align-items: start;
  }
}

.seasons-headline {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(36px, 4.6vw, 64px);
  line-height: 1.06;
  letter-spacing: -0.015em;
  color: var(--deep);
  margin: 0;
  max-width: 17ch;
  text-wrap: balance;
}

.seasons-description {
  font-size: 18px;
  line-height: 1.6;
  color: var(--body);
  margin: 0;
  max-width: 52ch;
}

.seasons-photo-wrapper {
  width: 100%;
  height: clamp(260px, 32vw, 460px);
  margin-bottom: 0;
  overflow: hidden;
}

.seasons-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.seasons-panel {
  background-color: var(--mango);
  padding: clamp(20px, 3.4vw, 48px);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.season-bars-container {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.season-bar-row {
  display: grid;
  grid-template-columns: 60px 1fr;
  align-items: center;
  gap: 1rem;
}

.season-name {
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  color: var(--deep);
}

.bars-track {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 0.5rem;
}

.season-bar {
  height: 10px;
  border-radius: 2px;
}

.seasons-row {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 0.5rem;
}

.month-column {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  align-items: center;
}

.color-square {
  width: 100%;
  aspect-ratio: 1;
  border: 1.5px solid;
  border-radius: 2px;
  min-width: 24px;
}

.month-button {
  padding: 0.5rem;
  background-color: transparent;
  border: none;
  font-size: 14px;
  font-weight: var(--font-weight-medium);
  color: var(--deep);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  position: relative;
}

.month-button.active {
  font-weight: var(--font-weight-bold);
  border-bottom-color: var(--deep);
  border-bottom-width: 4px;
}

.month-button:hover {
  opacity: 0.8;
}

.seasons-readout {
  display: grid;
  grid-template-columns: auto auto 1fr;
  gap: 3rem;
  align-items: flex-start;
  margin-top: 2rem;
}

.readout-month {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(48px, 8vw, 96px);
  line-height: 0.9;
  color: var(--deep);
  margin: 0;
}

.readout-stat {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: flex-start;
}

.readout-value {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(32px, 5vw, 64px);
  line-height: 0.9;
  color: var(--deep);
  margin: 0;
}

.readout-description {
  font-size: 16px;
  color: var(--body);
  line-height: 1.6;
}

.readout-hint {
  font-size: 14px;
  color: var(--line);
}

@media (max-width: 768px) {
  .seasons-row {
    gap: 0.25rem;
  }

  .color-square {
    min-width: 20px;
  }

  .month-button {
    font-size: 12px;
    padding: 0.25rem;
  }

  .readout-month {
    font-size: 32px;
  }
}
</style>
