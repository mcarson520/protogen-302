<template>
  <ColorBlock id="data" background="pale" split>
    <div class="data-right">
      <div class="data-label">What the data says</div>
      <h2 class="data-headline">Iced matcha is the front door. Pastry is the living room.</h2>
      <p class="data-text">Drinks bring people in, but pastry carries far more than its share of the money at Little River and Coral Gables.</p>

      <div class="data-charts">
        <!-- Orders Chart -->
        <div class="chart-row">
          <div class="chart-label">What people order</div>
          <div class="split-bar">
            <div class="bar-segment drinks-orders" style="width: 65%"></div>
            <div class="bar-segment pastry-orders" style="width: 35%"></div>
          </div>
          <div class="chart-values">65% drinks | 35% pastry</div>
        </div>

        <!-- Spending Chart -->
        <div class="chart-row">
          <div class="chart-label">What they spend</div>
          <div class="split-bar">
            <div class="bar-segment drinks-spend" style="width: 55%"></div>
            <div class="bar-segment pastry-spend" style="width: 45%"></div>
          </div>
          <div class="chart-values">55% drinks | 45% pastry</div>
        </div>
      </div>
    </div>

    <div class="data-left">
      <StoryPhoto photo-key="brisa" class="data-photo" />
    </div>
  </ColorBlock>
</template>

<script setup lang="ts">
import ColorBlock from './ColorBlock.vue'
import StoryPhoto from './StoryPhoto.vue'
</script>

<style scoped>
/* Swap grid columns so photo appears on left, content on right */
.data-left {
  grid-column: 1;
  order: -1;
}

.data-right {
  grid-column: 2;
  order: 0;
  padding: clamp(56px, 7vw, 104px) clamp(20px, 5.5vw, 80px);
}

@media (max-width: 1024px) {
  .data-left {
    grid-column: 1;
    order: -1;
  }

  .data-right {
    grid-column: 1;
    order: 0;
  }
}

.data-label {
  font-size: 15px;
  font-weight: var(--font-weight-semibold);
  color: var(--forest);
  margin: 0 0 0.5rem 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.data-headline {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(36px, 4.6vw, 64px);
  line-height: 1.06;
  letter-spacing: -0.015em;
  color: var(--deep);
  margin: 0 0 1.5rem 0;
  max-width: 17ch;
  text-wrap: balance;
}

.data-text {
  font-size: 18px;
  line-height: 1.6;
  color: var(--body);
  margin: 0 0 2rem 0;
  max-width: 52ch;
}

.data-charts {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.chart-row {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.chart-label {
  font-size: 16px;
  font-weight: var(--font-weight-medium);
  color: var(--body);
}

.split-bar {
  display: flex;
  height: 64px;
  gap: 3px;
  border-radius: 0;
}

.bar-segment {
  flex: 1;
}

.drinks-orders {
  background-color: var(--leaf);
}

.pastry-orders {
  background-color: var(--brick);
}

.drinks-spend {
  background-color: var(--leaf);
}

.pastry-spend {
  background-color: var(--brick);
}

.chart-values {
  font-size: 16px;
  color: var(--body);
  font-weight: var(--font-weight-medium);
}

@media (max-width: 768px) {
  .data-charts {
    gap: 1.5rem;
  }

  .split-bar {
    height: 48px;
  }
}
</style>
