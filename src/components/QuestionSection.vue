<template>
  <ColorBlock id="question" background="cream">
    <div class="question-section">
      <!-- Top Row: Headline (left) + Description (right, bottom-aligned) -->
      <div class="question-header">
        <div class="question-left">
          <div class="question-label">The question</div>
          <h2 class="question-headline">From pop-up to five shops in under three years.</h2>
        </div>
        <div class="question-right">
          <p class="question-description">
            Matchita grew from weekend Instagram pop-ups to five shops across Miami. Founder Camila Reyes is about to sign a 10-year lease for shop #6. Before she does, she needs to know: is this growth real, or riding a trend?
          </p>
        </div>
      </div>

      <!-- Left Side: Big Number and Caption -->
      <div class="question-number-section">
        <div class="big-number-wrapper">
          <span class="stat-value">$18k → $310k</span>
          <span class="stat-label">a month</span>
        </div>
        <p class="stat-caption">First pop-up, Jul 2023 → five shops, Nov 2026.</p>
      </div>

      <!-- Full Width: Shop Pills -->
      <div class="question-pills-row">
        <button
          class="pill"
          :class="{ active: selectedShop === null }"
          @click="selectedShop = null"
        >
          All shops
        </button>
        <button
          v-for="shop in shops"
          :key="shop.id"
          class="pill"
          :class="{ active: selectedShop === shop.id }"
          @click="selectedShop = shop.id"
        >
          {{ shop.name }}
        </button>
      </div>

      <!-- Full Width Chart -->
      <div class="question-chart-wrapper">
        <svg
          :viewBox="`0 0 1300 550`"
          class="stacked-area-chart"
          :style="{ maxWidth: '100%', height: 'auto' }"
        >
          <!-- Horizontal gridlines only -->
          <g class="gridlines">
            <line v-for="(val, i) in yAxisLabels" :key="`gridline-${i}`" x1="130" :y1="getYCoord(val)" x2="1150" :y2="getYCoord(val)" stroke="var(--line)" stroke-width="0.5" stroke-opacity="0.3" />
          </g>

          <!-- Y-axis labels -->
          <g class="y-axis">
            <text v-for="(val, i) in yAxisLabels" :key="`y-label-${i}`" x="120" :y="getYCoord(val) + 4" text-anchor="end" font-size="13" fill="var(--body)">
              ${{ Math.round(val) }}k
            </text>
          </g>

          <!-- "Not open yet" areas for single shop view -->
          <g v-if="selectedShop" class="not-open-areas">
            <rect
              v-for="shop in visibleShops"
              :key="`not-open-${shop.id}`"
              x="130"
              y="20"
              :width="getNotOpenWidth(shop)"
              height="480"
              fill="var(--pale)"
              opacity="0.4"
            />
            <text
              v-for="shop in visibleShops"
              :key="`not-open-text-${shop.id}`"
              :x="130 + getNotOpenWidth(shop) / 2"
              y="270"
              text-anchor="middle"
              font-size="14"
              fill="var(--line)"
              opacity="0.6"
            >
              Not open yet
            </text>
          </g>

          <!-- Stacked areas with white separator lines -->
          <g class="areas">
            <path
              v-for="(shop, idx) in visibleShops"
              :key="`area-${shop.id}`"
              :d="getAreaPath(shop, idx)"
              :fill="shop.color"
              :opacity="1"
            />
          </g>

          <!-- White separator lines between areas -->
          <g v-if="!selectedShop" class="separator-lines">
            <path
              v-for="(_, idx) in shops.slice(0, -1)"
              :key="`sep-${idx}`"
              :d="getSeparatorPath(idx)"
              stroke="var(--white)"
              stroke-width="2"
              fill="none"
            />
          </g>

          <!-- Opening markers -->
          <g v-if="!selectedShop" class="opening-labels">
            <text
              v-for="marker in openingMarkers"
              :key="`marker-label-${marker.quarter}`"
              :x="getXCoord(marker.index)"
              y="12"
              text-anchor="middle"
              font-size="12"
              fill="var(--deep)"
              font-weight="600"
            >
              {{ marker.shop }}
            </text>
            <text
              v-for="marker in openingMarkers"
              :key="`marker-date-${marker.quarter}`"
              :x="getXCoord(marker.index)"
              y="26"
              text-anchor="middle"
              font-size="12"
              fill="var(--line)"
            >
              {{ marker.quarter }}
            </text>
          </g>

          <!-- Opening marker dashed lines -->
          <g v-if="!selectedShop" class="opening-markers">
            <line
              v-for="marker in openingMarkers"
              :key="`line-${marker.quarter}`"
              :x1="getXCoord(marker.index)"
              y1="30"
              :x2="getXCoord(marker.index)"
              y2="500"
              stroke="var(--line)"
              stroke-width="1"
              stroke-dasharray="4,4"
              opacity="0.3"
            />
          </g>

          <!-- Shop labels (right edge) - desktop only -->
          <g v-if="!selectedShop" class="shop-labels">
            <text
              v-for="shop in shops"
              :key="`label-${shop.id}`"
              x="1170"
              :y="getLabelY(shop)"
              font-size="12"
              fill="var(--deep)"
              font-weight="600"
            >
              {{ shop.name }} ${{ latestValue(shop) }}k
            </text>
          </g>

          <!-- X-axis labels -->
          <g class="x-axis">
            <text
              v-for="(_, idx) in quarters"
              :key="`x-${idx}`"
              :x="getXCoord(idx)"
              y="520"
              text-anchor="middle"
              font-size="12"
              fill="var(--body)"
              :display="shouldShowLabel(idx) ? 'block' : 'none'"
            >
              {{ quarters[idx] }}
            </text>
          </g>

          <!-- Hover area for tooltips -->
          <g class="hover-layer">
            <rect
              v-for="(_, idx) in quarters"
              :key="`hover-${idx}`"
              :x="getXCoord(idx) - 25"
              y="20"
              width="50"
              height="480"
              fill="transparent"
              @mouseover="hoveredQuarter = idx"
              @mouseout="hoveredQuarter = null"
            />
          </g>

          <!-- Hover vertical line -->
          <line
            v-if="hoveredQuarter !== null"
            :x1="getXCoord(hoveredQuarter)"
            y1="20"
            :x2="getXCoord(hoveredQuarter)"
            y2="500"
            stroke="var(--deep)"
            stroke-width="2"
            opacity="0.5"
          />

          <!-- Tooltip -->
          <g v-if="hoveredQuarter !== null" class="tooltip">
            <rect
              :x="getXCoord(hoveredQuarter) - 70"
              y="30"
              width="140"
              height="50"
              rx="6"
              fill="var(--white)"
              stroke="var(--deep)"
              stroke-width="1"
              filter="drop-shadow(0 2px 8px rgba(0,0,0,0.15))"
            />
            <text
              :x="getXCoord(hoveredQuarter)"
              y="52"
              text-anchor="middle"
              font-size="12"
              font-weight="600"
              fill="var(--deep)"
            >
              {{ quarters[hoveredQuarter] }}
            </text>
            <text
              :x="getXCoord(hoveredQuarter)"
              y="68"
              text-anchor="middle"
              font-size="11"
              fill="var(--line)"
            >
              Total: ${{ totals[hoveredQuarter] }}k
            </text>
          </g>
        </svg>
      </div>

      <!-- Mobile legend (shown below 768px) -->
      <div v-if="!selectedShop" class="shop-legend">
        <div v-for="shop in shops" :key="shop.id" class="legend-item">
          <div class="legend-color" :style="{ backgroundColor: shop.color }"></div>
          <span>{{ shop.name }}: ${{ latestValue(shop) }}k</span>
        </div>
      </div>

      <!-- Footer -->
      <p class="chart-footer">
        <span>Average monthly revenue per quarter. Hover or tap a quarter for the breakdown. Picking one shop zooms the scale to that shop.</span>
        <span class="invented-pill">Invented data</span>
      </p>
    </div>
  </ColorBlock>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ColorBlock from './ColorBlock.vue'
import revenueData from '../data/revenue-quarterly.json'

interface Shop {
  id: string
  name: string
  color: string
  openedQuarter: string
  openedLabel: string
  share: number
  description: string
  values: (number | null)[]
  isNew?: boolean
}

const selectedShop = ref<string | null>(null)
const hoveredQuarter = ref<number | null>(null)

const quarters = revenueData.quarters
const shops = revenueData.shops as Shop[]
const totals = revenueData.totals

const visibleShops = computed(() => {
  if (selectedShop.value) {
    return shops.filter(s => s.id === selectedShop.value)
  }
  return shops
})

const openingMarkers = computed(() => {
  if (selectedShop.value) {
    const shop = shops.find(s => s.id === selectedShop.value)
    if (!shop) return []
    const idx = quarters.indexOf(shop.openedQuarter)
    const dateStr = shop.openedLabel.split(' ').slice(-2).join(' ')
    return [{ quarter: dateStr, shop: shop.name, index: idx }]
  }

  return [
    { quarter: "Jul '23", shop: "First pop-up", index: 0 },
    { quarter: "Mar '24", shop: "Flagship opens", index: 2 },
    { quarter: "Nov '24", shop: "Wynwood", index: 5 },
    { quarter: "Jun '25", shop: "Coral Gables", index: 7 },
    { quarter: "Mar '26", shop: "Brickell", index: 10 },
    { quarter: "Sep '26", shop: "Miami Beach", index: 12 },
  ]
})

const getXCoord = (idx: number) => {
  return 130 + (idx / (quarters.length - 1)) * 1000
}

const getYCoord = (value: number) => {
  const maxValue = selectedShop.value ? getMaxForShop() : 320
  return 500 - (value / maxValue) * 480
}

const getMaxForShop = () => {
  if (!selectedShop.value) return 320
  const shop = shops.find(s => s.id === selectedShop.value)
  if (!shop) return 320

  const maxVal = Math.max(...shop.values.filter(v => v !== null))
  if (!maxVal) return 40

  const rounded = Math.ceil(maxVal / 20) * 20
  return Math.max(rounded, 40)
}

const getAreaPath = (shop: Shop, layerIdx: number) => {
  if (selectedShop.value) {
    const points: Array<[number, number]> = []
    for (let i = 0; i < quarters.length; i++) {
      const val = shop.values[i]
      if (val !== null) {
        points.push([getXCoord(i), getYCoord(val)])
      }
    }
    if (points.length === 0) return ''

    let pathD = `M ${points[0][0]},${points[0][1]}`
    for (let i = 1; i < points.length; i++) {
      pathD += ` L ${points[i][0]},${points[i][1]}`
    }
    for (let i = points.length - 1; i >= 0; i--) {
      pathD += ` L ${points[i][0]},500`
    }
    pathD += ' Z'
    return pathD
  } else {
    const topPoints: Array<[number, number]> = []
    const bottomPoints: Array<[number, number]> = []

    for (let i = 0; i < quarters.length; i++) {
      let cumulativeBelow = 0
      for (let j = 0; j < layerIdx; j++) {
        const val = shops[j].values[i]
        if (val !== null) cumulativeBelow += val
      }

      const val = shop.values[i]
      if (val !== null) {
        topPoints.push([getXCoord(i), getYCoord(cumulativeBelow + val)])
        bottomPoints.push([getXCoord(i), getYCoord(cumulativeBelow)])
      }
    }
    if (topPoints.length === 0) return ''

    let pathD = `M ${topPoints[0][0]},${topPoints[0][1]}`
    for (let i = 1; i < topPoints.length; i++) {
      pathD += ` L ${topPoints[i][0]},${topPoints[i][1]}`
    }
    for (let i = bottomPoints.length - 1; i >= 0; i--) {
      pathD += ` L ${bottomPoints[i][0]},${bottomPoints[i][1]}`
    }
    pathD += ' Z'
    return pathD
  }
}

const getSeparatorPath = (layerIdx: number) => {
  const points: Array<[number, number]> = []
  for (let i = 0; i < quarters.length; i++) {
    let cumulative = 0
    for (let j = 0; j <= layerIdx; j++) {
      const val = shops[j].values[i]
      if (val !== null) cumulative += val
    }
    points.push([getXCoord(i), getYCoord(cumulative)])
  }

  if (points.length === 0) return ''
  let pathD = `M ${points[0][0]},${points[0][1]}`
  for (let i = 1; i < points.length; i++) {
    pathD += ` L ${points[i][0]},${points[i][1]}`
  }
  return pathD
}

const getLabelY = (shop: Shop) => {
  let cumulative = 0
  const idx = quarters.length - 1

  for (const s of shops) {
    if (s.id === shop.id) {
      const val = s.values[idx]
      if (val !== null) {
        return getYCoord(cumulative + val / 2)
      }
      return 0
    }
    const val = s.values[idx]
    if (val !== null) cumulative += val
  }
  return 0
}

const getNotOpenWidth = (shop: Shop) => {
  const firstOpenIdx = shop.values.findIndex(v => v !== null)
  if (firstOpenIdx === -1) return 1000
  return getXCoord(firstOpenIdx) - 130
}

const latestValue = (shop: Shop) => {
  const val = shop.values[quarters.length - 1]
  return val ?? 0
}

const yAxisMax = computed(() => {
  return selectedShop.value ? getMaxForShop() : 320
})

const yAxisLabels = computed(() => {
  const max = yAxisMax.value
  return [max, max * 0.75, max * 0.5, max * 0.25, 0]
})

const shouldShowLabel = (idx: number) => {
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return idx % 2 === 0
  }
  return true
}
</script>

<style scoped>
.question-section {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.question-header {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: flex-end;
}

@media (max-width: 768px) {
  .question-header {
    grid-template-columns: 1fr;
    align-items: start;
  }
}

.question-left-stack {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 50%;
}

@media (max-width: 768px) {
  .question-left-stack {
    max-width: 100%;
  }
}

.question-number-section {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 50%;
}

@media (max-width: 768px) {
  .question-number-section {
    max-width: 100%;
  }
}

.question-pills-row {
  display: flex;
  flex-direction: row;
  gap: 0.75rem;
  flex-wrap: nowrap;
  overflow-x: auto;
  width: 100%;
  padding-bottom: 0.5rem;
}

.question-chart-wrapper {
  grid-column: 1 / -1;
  background-color: var(--white);
  border-radius: 8px;
  padding: 1.5rem;
  width: 100%;
}

.question-label {
  font-size: 15px;
  font-weight: var(--font-weight-semibold);
  color: var(--forest);
  margin: 0 0 0.5rem 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.question-headline {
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

.question-description {
  font-size: 18px;
  line-height: 1.6;
  color: var(--body);
  margin: 0;
  max-width: 52ch;
}

.big-number-wrapper {
  display: flex;
  flex-direction: row;
  align-items: baseline;
  gap: 0;
}

.stat-value {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: 36px;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--deep);
  margin: 0;
}

.stat-label {
  font-family: var(--font-family-sans);
  font-size: 16px;
  line-height: 1.4;
  color: var(--body);
  margin: 0;
  display: inline;
  margin-left: 0.3em;
}

.stat-caption {
  font-size: 18px;
  line-height: 1.6;
  color: var(--line);
  margin: 0.5rem 0 0 0;
}

.shop-pills {
  display: flex;
  flex-direction: row;
  gap: 0.75rem;
  flex-wrap: nowrap;
  overflow-x: auto;
}

.pill {
  min-height: 44px;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--line);
  background-color: var(--white);
  color: var(--deep);
  font-weight: var(--font-weight-medium);
  font-size: 16px;
  cursor: pointer;
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.pill.active {
  background-color: var(--forest);
  color: var(--white);
  border-color: var(--forest);
  box-shadow: 0 2px 8px rgba(47, 74, 42, 0.15);
}

.pill:hover {
  border-color: var(--forest);
  background-color: rgba(47, 74, 42, 0.05);
}

.stacked-area-chart {
  font-family: var(--font-family-sans);
}

.shop-legend {
  display: none;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 1rem;
  padding: 1rem;
  background-color: var(--pale);
  border-radius: var(--radius-md);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 16px;
  color: var(--body);
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  flex-shrink: 0;
}

.chart-footer {
  font-size: 16px;
  color: var(--line);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin: 0;
}

.invented-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  font-size: 12px;
  color: var(--line);
  font-weight: var(--font-weight-medium);
}

@media (max-width: 768px) {
  .shop-labels {
    display: none;
  }

  .shop-legend {
    display: grid;
  }

  .question-chart-wrapper {
    padding: 1rem;
  }
}
</style>
