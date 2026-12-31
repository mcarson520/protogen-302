<script setup lang="ts">
import ColorBlock from './ColorBlock.vue'

const shops = [
  { id: 'wynwood', name: 'Wynwood', mentions: 1260, repeat: 28, isBold: true },
  { id: 'little-river', name: 'Little River', mentions: 760, repeat: 58, isBold: false },
  { id: 'brickell', name: 'Brickell', mentions: 510, repeat: 55, isBold: false },
  { id: 'coral-gables', name: 'Coral Gables', mentions: 420, repeat: 62, isBold: true },
  { id: 'miami-beach', name: 'Miami Beach', mentions: 340, repeat: 32, isBold: false },
]

const maxMentions = Math.max(...shops.map(s => s.mentions))
const maxRepeat = Math.max(...shops.map(s => s.repeat))

const getMentionsWidth = (mentions: number) => (mentions / maxMentions) * 100
const getRepeatWidth = (repeat: number) => (repeat / maxRepeat) * 100
</script>

<template>
  <ColorBlock id="reality" background="white">
    <div class="reality-container">
      <div class="reality-content">
        <div class="reality-label">The reality check</div>
        <h2 class="reality-headline">Wynwood gets the photos. Coral Gables gets the regulars.</h2>
        <p class="reality-description">Wynwood is mentioned three times as often as Coral Gables. Coral Gables brings people back more than twice as often.</p>
      </div>

      <div class="reality-chart">
        <div class="mirrored-bars">
          <div class="chart-axis-labels">
            <div class="chart-axis-label left-label">Social mentions a month</div>
            <div class="chart-axis-label right-label">Customers who come back</div>
          </div>

          <div class="bars-container">
            <div v-for="shop in shops" :key="shop.id" class="bar-row">
              <!-- Left bar (mentions) -->
              <div class="bar-left-wrapper">
                <span class="bar-value left-value">{{ shop.mentions }}</span>
                <div class="bar-left" :class="shop.id" :style="{ width: `${getMentionsWidth(shop.mentions)}%` }" />
              </div>

              <!-- Shop name in center -->
              <div class="shop-name" :class="{ bold: shop.isBold }">{{ shop.name }}</div>

              <!-- Right bar (repeat customers) -->
              <div class="bar-right-wrapper">
                <div class="bar-right" :class="shop.id" :style="{ width: `${getRepeatWidth(shop.repeat)}%` }" />
                <span class="bar-value right-value">{{ shop.repeat }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </ColorBlock>
</template>

<style scoped>
.reality-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;
}

@media (max-width: 1024px) {
  .reality-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.reality-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.reality-label {
  font-size: 15px;
  font-weight: var(--font-weight-semibold);
  color: var(--forest);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
}

.reality-headline {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(28px, 4vw, 48px);
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--deep);
  margin: 0;
}

.reality-description {
  font-size: 16px;
  line-height: 1.6;
  color: var(--body);
  margin: 0;
  max-width: 52ch;
}

.reality-chart {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.chart-axis-labels {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 1rem;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.chart-axis-label {
  font-size: 16px;
  color: var(--deep);
  font-weight: var(--font-weight-semibold);
}

.left-label {
  text-align: left;
}

.right-label {
  text-align: right;
  grid-column: 3;
}

.mirrored-bars {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.bars-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.bar-row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem;
  min-height: clamp(36px, 4vw, 56px);
}

.bar-left-wrapper {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
}

.bar-left {
  flex: 1;
  height: 32px;
  background-color: #B0817A;
  border-radius: 4px;
  flex-shrink: 1;
}

.bar-left.wynwood {
  background-color: #B23A2A;
}

.bar-right-wrapper {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
}

.bar-right {
  flex: 1;
  height: 32px;
  background-color: #789A62;
  border-radius: 4px;
  flex-shrink: 1;
}

.bar-right.coral-gables {
  background-color: #2F4A2A;
}

.bar-value {
  font-size: 16px;
  color: var(--deep);
  font-weight: var(--font-weight-medium);
  white-space: nowrap;
  min-width: 60px;
}

.left-value {
  text-align: right;
}

.right-value {
  text-align: left;
}

.shop-name {
  font-size: 14px;
  color: var(--body);
  text-align: center;
  min-width: 100px;
}

.shop-name.bold {
  font-weight: var(--font-weight-bold);
  color: var(--deep);
}
</style>
