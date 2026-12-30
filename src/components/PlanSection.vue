<script setup lang="ts">
import ColorBlock from './ColorBlock.vue'
import StoryPhoto from './StoryPhoto.vue'

interface PlanCard {
  id: string
  timeline: string
  title: string
  description: string
  reason: string
  linkText: string
  linkTarget: string
  photoKey?: string
  isTile?: boolean
  tileColor?: string
}

const cards: PlanCard[] = [
  {
    id: 'now',
    timeline: 'Now, next 6 months',
    title: 'Open Coconut Grove',
    description: 'Lead with pastry and the Brisa. Turn first visits into second visits with a loyalty reward.',
    reason: '19% of loyalty members live nearby with no shop.',
    linkText: 'See where regulars live',
    linkTarget: '#where',
    isTile: true,
    tileColor: '#F5B5A8',
  },
  {
    id: 'next',
    timeline: 'Next, 6 to 18 months',
    title: 'Lock in matcha, grow retail',
    description: 'Sign a yearly contract direct with a farm. Expand the Casa Tin and sell pastry wholesale.',
    reason: 'Matcha costs are up 85% while pastry holds steady.',
    linkText: 'See the cost squeeze',
    linkTarget: '#cost',
    photoKey: 'retail',
  },
  {
    id: 'later',
    timeline: 'Later, 18 to 36 months',
    title: 'Go beyond matcha',
    description: 'Add hojicha and other Japanese teas, so Matchita is a tea bakery and not a one-trend shop.',
    reason: 'Trends move and habits stay. Regulars are 58% of sales.',
    linkText: 'See if matcha is a phase',
    linkTarget: '#phase',
    photoKey: 'hojicha',
  },
]
</script>

<template>
  <ColorBlock id="plan" background="matcha">
    <div class="plan-content">
      <h2 class="plan-headline">Built to last, not built on a trend.</h2>

      <div class="plan-cards">
        <div v-for="card in cards" :key="card.id" class="plan-card">
          <!-- Top section: Tile or Photo -->
          <div class="card-top" :class="{ 'is-tile': card.isTile }">
            <div v-if="card.isTile" class="card-tile" :style="{ backgroundColor: card.tileColor }">
              <div class="tile-number">#6</div>
            </div>
            <StoryPhoto v-else :photo-key="card.photoKey!" class="card-photo" />
          </div>

          <!-- Card content -->
          <div class="card-body">
            <div class="card-timeline">{{ card.timeline }}</div>
            <h3 class="card-title">{{ card.title }}</h3>
            <p class="card-description">{{ card.description }}</p>
            <p class="card-reason">{{ card.reason }}</p>
            <a :href="card.linkTarget" class="card-link">{{ card.linkText }}</a>
          </div>
        </div>
      </div>
    </div>
  </ColorBlock>

  <!-- Watch List Section -->
  <ColorBlock id="watch" background="deep">
    <div class="watch-content">
      <h2 class="watch-headline">What we'd watch</h2>

      <div class="watch-items">
        <div class="watch-item">
          <div class="watch-label">Repeat customers fall below</div>
          <div class="watch-number">55%</div>
          <div class="watch-current">of sales. Today they are at 58%.</div>
        </div>

        <div class="watch-item">
          <div class="watch-label">Matcha falls below</div>
          <div class="watch-number">50%</div>
          <div class="watch-current">of drink sales. Today it is around 60%.</div>
        </div>

        <div class="watch-item">
          <div class="watch-label">Post spikes shrink below</div>
          <div class="watch-number">35%</div>
          <div class="watch-current">lift, the size of the Pastelito Verde post.</div>
        </div>
      </div>
    </div>
  </ColorBlock>

  <!-- Footer -->
  <ColorBlock id="footer" background="guava">
    <div class="footer-content">
      <h2 class="footer-headline">Ready to explore the data yourself?</h2>

      <div class="footer-buttons">
        <a href="/explore" class="footer-button primary">Explore the data</a>
        <a href="/about" class="footer-button secondary">About this data</a>
      </div>

      <p class="footer-disclaimer">Matchita is a made-up business. All data is invented and photos are AI-generated.</p>
    </div>
  </ColorBlock>
</template>

<style scoped>
.plan-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.plan-headline {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(32px, 4.6vw, 56px);
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--white);
  margin: 0;
  max-width: 20ch;
}

.plan-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

@media (max-width: 1024px) {
  .plan-cards {
    grid-template-columns: 1fr;
  }
}

.plan-card {
  display: flex;
  flex-direction: column;
  background-color: var(--cream);
  border-radius: 0;
  overflow: hidden;
  height: 100%;
}

.card-top {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  flex-shrink: 0;
}

.card-top.is-tile {
  background-color: #F5B5A8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-tile {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 120px;
  font-weight: var(--font-weight-bold);
  color: rgba(255, 255, 255, 0.3);
}

.tile-number {
  line-height: 0.8;
}

.card-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.5rem;
}

.card-timeline {
  font-size: 12px;
  font-weight: var(--font-weight-semibold);
  color: var(--brick);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
}

.card-title {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: 30px;
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--deep);
  margin: 0;
}

.card-description {
  font-size: 15px;
  line-height: 1.6;
  color: var(--body);
  margin: 0;
}

.card-reason {
  font-size: 13px;
  line-height: 1.6;
  color: var(--line);
  margin: 0;
  margin-top: auto;
}

.card-link {
  display: inline-block;
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  color: var(--forest);
  text-decoration: none;
  border-bottom: 2px solid var(--forest);
  padding-bottom: 2px;
  transition: color 0.2s;
  margin-top: 1rem;
  width: fit-content;
}

.card-link:hover {
  color: var(--deep);
  border-bottom-color: var(--deep);
}

.card-link:focus-visible {
  outline: 3px solid var(--deep);
  outline-offset: 2px;
  box-shadow: 0 0 0 7px white;
}

/* Watch List */
.watch-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.watch-headline {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(32px, 4.6vw, 56px);
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--white);
  margin: 0;
  max-width: 20ch;
}

.watch-items {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

@media (max-width: 1024px) {
  .watch-items {
    grid-template-columns: 1fr;
  }
}

.watch-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.watch-label {
  font-size: 14px;
  color: var(--white);
  opacity: 0.9;
}

.watch-number {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(48px, 6vw, 84px);
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--guava);
  margin: 0;
}

.watch-current {
  font-size: 14px;
  color: var(--white);
  opacity: 0.85;
}

/* Footer */
.footer-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: center;
  text-align: center;
}

.footer-headline {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(28px, 4vw, 48px);
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--deep);
  margin: 0;
  max-width: 30ch;
}

.footer-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.footer-button {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 24px;
  font-size: 15px;
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
  transition: all 0.2s;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer-button.primary {
  background-color: var(--deep);
  color: var(--white);
}

.footer-button.primary:hover {
  background-color: #1a2817;
}

.footer-button.secondary {
  background-color: transparent;
  color: var(--deep);
  border: 2px solid var(--deep);
}

.footer-button.secondary:hover {
  background-color: rgba(34, 55, 31, 0.05);
}

.footer-button:focus-visible {
  outline: 3px solid var(--deep);
  outline-offset: 2px;
  box-shadow: 0 0 0 7px white;
}

.footer-disclaimer {
  font-size: 13px;
  color: var(--deep);
  margin: 0;
  opacity: 0.85;
}
</style>
