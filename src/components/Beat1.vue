<template>
  <section class="beat-1">
    <!-- Headline -->
    <h1 class="beat-headline">From pop-up to five shops in under three years.</h1>

    <!-- Introduction paragraph -->
    <p class="beat-intro">
      Matchita grew from weekend Instagram pop-ups to five shops across Miami. Founder Camila Reyes is about to sign a 10-year lease for shop #6. Before she does, she needs to know: is this growth real, or riding a trend?
    </p>

    <!-- Big Number with Caption -->
    <div class="number-section">
      <div class="big-number">
        <span class="value">$18k → $310k</span>
        <span class="unit">a month</span>
      </div>
      <p class="caption">First pop-up, Jul 2023 → five shops, Nov 2026.</p>
    </div>

    <!-- Shop Pills -->
    <div class="shop-pills">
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

    <!-- Chart -->
    <div class="chart-wrapper">
      <svg
        :viewBox="`0 0 1300 550`"
        class="stacked-area-chart"
        :style="{ maxWidth: '100%', height: 'auto' }"
      >
        <!-- Grid -->
        <defs>
          <!-- No vertical grid pattern, just horizontal gridlines via g below -->
        </defs>
        <!-- Horizontal gridlines only (no vertical) -->
        <g class="gridlines">
          <line v-for="(val, i) in yAxisLabels" :key="`gridline-${i}`" x1="130" :y1="getYCoord(val)" x2="1150" :y2="getYCoord(val)" stroke="#E6E0D0" stroke-width="0.5" />
        </g>

        <!-- Y-axis labels and gridlines -->
        <g class="y-axis">
          <line v-for="(val, i) in yAxisLabels" :key="`gridline-${i}`" x1="130" :y1="getYCoord(val)" x2="1150" :y2="getYCoord(val)" stroke="#E6E0D0" stroke-width="0.5" />
          <text v-for="(val, i) in yAxisLabels" :key="`y-label-${i}`" x="120" :y="getYCoord(val) + 4" text-anchor="end" font-size="13" fill="#2f4a2a">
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
            fill="#F3EEE2"
            opacity="0.4"
          />
          <text
            v-for="shop in visibleShops"
            :key="`not-open-text-${shop.id}`"
            :x="130 + getNotOpenWidth(shop) / 2"
            y="270"
            text-anchor="middle"
            font-size="14"
            fill="#999"
            opacity="0.6"
          >
            Not open yet
          </text>
        </g>

        <!-- Stacked areas or single shop area -->
        <g class="areas">
          <path
            v-for="(shop, idx) in visibleShops"
            :key="shop.id"
            :d="getAreaPath(shop, idx)"
            :fill="shop.color"
            :opacity="1"
          />
        </g>

        <!-- Opening markers (labels above chart) -->
        <g v-if="!selectedShop" class="opening-labels">
          <text
            v-for="marker in openingMarkers"
            :key="`marker-label-${marker.quarter}`"
            :x="getXCoord(marker.index)"
            y="12"
            text-anchor="middle"
            font-size="12"
            fill="#2f4a2a"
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
            fill="#999"
          >
            {{ marker.quarter }}
          </text>
        </g>

        <!-- Opening marker lines -->
        <g v-if="!selectedShop" class="opening-markers">
          <line
            v-for="marker in openingMarkers"
            :key="`line-${marker.quarter}`"
            :x1="getXCoord(marker.index)"
            y1="30"
            :x2="getXCoord(marker.index)"
            y2="500"
            stroke="#2f4a2a"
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
            fill="#2f4a2a"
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
            fill="#2f4a2a"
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
          stroke="#2f4a2a"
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
            fill="white"
            stroke="#2f4a2a"
            stroke-width="1"
            filter="drop-shadow(0 2px 8px rgba(0,0,0,0.15))"
          />
          <text
            :x="getXCoord(hoveredQuarter)"
            y="52"
            text-anchor="middle"
            font-size="12"
            font-weight="600"
            fill="#2f4a2a"
          >
            {{ quarters[hoveredQuarter] }}
          </text>
          <text
            :x="getXCoord(hoveredQuarter)"
            y="68"
            text-anchor="middle"
            font-size="11"
            fill="#666"
          >
            Total: ${{ totals[hoveredQuarter] }}k
          </text>
        </g>
      </svg>
    </div>

    <!-- Single shop description -->
    <p v-if="selectedShop" class="shop-description">
      {{ getShopDescription() }}
    </p>
    <div v-if="selectedShop && selectedShopData?.isNew" class="new-shop-pill">
      Only 2 quarters of data so far, opened Sep 2026
    </div>

    <!-- Shop legend (mobile only) -->
    <div v-if="!selectedShop" class="shop-legend">
      <div v-for="shop in shops" :key="shop.id" class="legend-item">
        <div class="legend-color" :style="{ backgroundColor: shop.color }"></div>
        <span>{{ shop.name }}: ${{ latestValue(shop) }}k</span>
      </div>
    </div>

    <!-- Footer -->
    <p class="footer">
      <span>Average monthly revenue per quarter. Hover or tap a quarter for the breakdown. Picking one shop zooms the scale to that shop.</span>
      <span class="invented-pill">Invented data</span>
    </p>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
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

  // Round up to nearest $20k
  const rounded = Math.ceil(maxVal / 20) * 20
  return Math.max(rounded, 40)
}

const getAreaPath = (shop: Shop, layerIdx: number) => {
  if (selectedShop.value) {
    // Single shop view: solid area from bottom
    const points: Array<[number, number]> = []
    for (let i = 0; i < quarters.length; i++) {
      const val = shop.values[i]
      if (val !== null) {
        points.push([getXCoord(i), getYCoord(val)])
      }
    }
    if (points.length === 0) return ''

    // Build closed path: top line + bottom line back
    let pathD = `M ${points[0][0]},${points[0][1]}`
    for (let i = 1; i < points.length; i++) {
      pathD += ` L ${points[i][0]},${points[i][1]}`
    }
    // Return to baseline
    for (let i = points.length - 1; i >= 0; i--) {
      pathD += ` L ${points[i][0]},500`
    }
    pathD += ' Z'
    return pathD
  } else {
    // Stacked view: cumulative areas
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

    // Build path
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

const getShopDescription = () => {
  const shop = shops.find(s => s.id === selectedShop.value)
  return shop?.description || ''
}

const selectedShopData = computed(() => {
  return shops.find(s => s.id === selectedShop.value)
})

const yAxisMax = computed(() => {
  return selectedShop.value ? getMaxForShop() : 320
})

const yAxisLabels = computed(() => {
  const max = yAxisMax.value
  return [max, max * 0.75, max * 0.5, max * 0.25, 0]
})

const shouldShowLabel = (idx: number) => {
  // On mobile, show every other quarter
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return idx % 2 === 0
  }
  return true
}
</script>

<style scoped>
.beat-1 {
  margin-bottom: var(--space-16);
  animation: fadeInUp 0.6s ease-out;
}

.beat-headline {
  font-family: var(--font-family-serif);
  font-size: 48px;
  font-weight: 700;
  color: #2f4a2a;
  margin: 0 0 var(--space-8) 0;
  line-height: 1.2;
}

.beat-intro {
  font-size: var(--font-size-base);
  color: var(--color-neutral-700);
  line-height: var(--line-height-relaxed);
  margin: 0 0 var(--space-12) 0;
}

.number-section {
  margin-bottom: var(--space-12);
}

.beat-content {
  margin-bottom: var(--space-8);
}

.big-number {
  font-family: var(--font-family-serif);
  font-size: 52px;
  font-weight: 700;
  color: #2f4a2a;
  margin-bottom: var(--space-2);
  line-height: 1.1;
}

.unit {
  font-size: 24px;
  font-weight: 400;
  margin-left: var(--space-2);
}

.caption {
  font-size: var(--font-size-base);
  color: var(--color-neutral-600);
  margin-top: var(--space-4);
  margin-bottom: 0;
}

.shop-pills {
  display: flex;
  gap: var(--space-3);
  margin-bottom: var(--space-12);
  overflow-x: auto;
  padding-bottom: var(--space-2);
}

.pill {
  min-height: 44px;
  padding: var(--space-2) var(--space-4);
  border-radius: 20px;
  border: 1px solid #E6E0D0;
  background-color: white;
  color: #2f4a2a;
  font-weight: 500;
  font-size: var(--font-size-sm);
  cursor: pointer;
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.pill.active {
  background-color: #2f4a2a;
  color: white;
  border-color: #2f4a2a;
  box-shadow: 0 2px 8px rgba(47, 74, 42, 0.15);
}

.pill:hover {
  border-color: #2f4a2a;
  background-color: rgba(47, 74, 42, 0.05);
}

.chart-wrapper {
  margin-bottom: var(--space-12);
  background-color: white;
  border-radius: var(--radius-lg);
  padding: var(--space-6);
}

.stacked-area-chart {
  font-family: var(--font-family-sans);
}

.shop-description {
  font-size: var(--font-size-base);
  color: var(--color-neutral-700);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-8);
}

.new-shop-pill {
  display: inline-block;
  padding: var(--space-2) var(--space-3);
  background-color: #EEF4EC;
  border: 1px solid #D0D8C8;
  border-radius: 12px;
  font-size: var(--font-size-sm);
  color: #666;
  font-weight: 500;
  margin-bottom: var(--space-8);
}

.footer {
  font-size: var(--font-size-sm);
  color: var(--color-neutral-500);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
}

.invented-pill {
  display: inline-flex;
  align-items: center;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-neutral-300);
  border-radius: 12px;
  font-size: var(--font-size-xs);
  color: var(--color-neutral-600);
  font-weight: 500;
}

.shop-legend {
  display: none;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
  margin-top: var(--space-6);
  padding: var(--space-6);
  background-color: var(--color-neutral-50);
  border-radius: var(--radius-md);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--font-size-sm);
  color: var(--color-neutral-700);
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .shop-legend {
    display: grid;
  }

  .shop-labels {
    display: none;
  }
}

@media (max-width: 768px) {
  .big-number {
    font-size: 36px;
  }

  .unit {
    font-size: 18px;
  }

  .shop-pills {
    min-width: 100%;
  }
}
</style>
