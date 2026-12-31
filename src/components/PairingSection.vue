<template>
  <ColorBlock id="pairing" background="guava" split>
    <div class="pairing-left">
      <h2 class="pairing-heading">
        <span class="pairing-big">6 in 10</span>
        <span class="pairing-subheading">orders pair a drink with something baked.</span>
      </h2>

      <div class="pairing-grid" role="img" aria-label="Ten drinks. Six have a croissant beside them, four do not.">
        <div v-for="i in 10" :key="i" class="pairing-icon">
          <OrderIcon :paired="i <= 6" />
        </div>
      </div>

      <div class="pairing-list">
        <div class="list-title">What people add most</div>
        <div class="list-items">
          <div class="list-item">
            <span>Brisa + Matcha Croissant</span>
            <span class="list-value">42%</span>
          </div>
          <div class="list-item">
            <span>Morning Tide + Matcha Croissant</span>
            <span class="list-value">38%</span>
          </div>
          <div class="list-item">
            <span>Redland Strawberry + Matcha Croissant</span>
            <span class="list-value">35%</span>
          </div>
        </div>
      </div>
    </div>

    <div class="pairing-right">
      <StoryPhoto photo-key="pairing" class="pairing-photo" />
    </div>
  </ColorBlock>
</template>

<script setup lang="ts">
import ColorBlock from './ColorBlock.vue'
import StoryPhoto from './StoryPhoto.vue'
import OrderIcon from './OrderIcon.vue'
</script>

<style scoped>
.pairing-left {
  padding: clamp(56px, 7vw, 104px) clamp(20px, 5.5vw, 80px);
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.pairing-right {
  height: 100%;
  min-height: clamp(420px, 50vw, 760px);
  overflow: hidden;
}

.pairing-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.pairing-heading {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0 0 2rem 0;
}

.pairing-big {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(84px, 11.5vw, 172px);
  line-height: 1;
  letter-spacing: 0;
  font-variation-settings: 'opsz' 40;
  color: var(--deep);
  display: block;
}

.pairing-subheading {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-semibold);
  font-size: clamp(26px, 2.6vw, 38px);
  line-height: 1.2;
  color: var(--deep);
  display: block;
}

.pairing-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1.5rem;
  max-width: 560px;
  margin: 0 0 2rem 0;
  width: 100%;
}

.pairing-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
}

.pairing-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 560px;
}

.list-title {
  font-size: 16px;
  font-weight: var(--font-weight-semibold);
  color: var(--deep);
}

.list-items {
  display: flex;
  flex-direction: column;
}

.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(34, 55, 31, 0.15);
  font-size: 16px;
  color: var(--body);
}

.list-item:last-child {
  border-bottom: none;
}

.list-value {
  font-weight: var(--font-weight-medium);
  color: var(--deep);
}

@media (max-width: 768px) {
  .pairing-grid {
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .pairing-heading {
    margin-bottom: 1.5rem;
  }
}
</style>
