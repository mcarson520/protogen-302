<script setup lang="ts">
import { ref } from 'vue'
import LineChart from '../components/charts/LineChart.vue'
import BarChart from '../components/charts/BarChart.vue'

const selectedLocation = ref('all')
const selectedView = ref<'units' | 'revenue'>('units')

// Story sections with beats grouped narratively
const sections = [
  {
    id: 'question',
    title: 'The Question',
    tagline: 'What if matcha is just a phase?',
    beats: [
      {
        headline: 'From pop-up to five shops in under three years.',
        description: 'In 36 months, Matchita grew from weekend Instagram pop-ups to 5 locations across Miami with ~40 staff. But founder Camila Reyes is about to sign a 10-year lease for location #6. Before she does, she needs to know: is this growth real and sustainable, or riding a trend?',
        isOpening: true,
      },
    ],
  },
  {
    id: 'investigation',
    title: 'What the Data Says',
    tagline: 'Understanding what\'s really driving growth',
    beats: [
      {
        headline: 'Iced matcha is the front door. Pastry is the living room.',
        description: 'Drinks bring people in, but pastries drive the ticket value. At locations like Little River and Coral Gables, bakery is 45% of revenue despite being only 35% of orders.',
      },
      {
        headline: '6 in 10 orders pair a drink with something baked.',
        description: 'The Matcha Croissant is the most popular pairing. This isn\'t a matcha shop—it\'s a tea bakery.',
      },
      {
        headline: 'A viral video can triple a weekend. Two weeks later it\'s gone.',
        description: 'The Ube Nube had 2.1M views in April 2025, lifted sales 180%, and then disappeared. Only 9% of the new customers came back.',
      },
      {
        headline: 'The posts that matter are the ones people come back for.',
        description: 'Pastelito Verde had a small 35% spike—but 41% of the new customers returned within 60 days and it became a permanent top-5 item. Big spikes matter less than conversion to repeat customers.',
      },
      {
        headline: 'The hype faded. Our regulars didn\'t.',
        description: 'Of customers who first came during a viral week, only 11% still buy at 12 months. Those who came during regular weeks? 46% are still here. Repeat customers now make up 58% of sales, up from 35% in 2024.',
      },
    ],
  },
  {
    id: 'reality',
    title: 'The Reality Check',
    tagline: 'Constraints that shape the next move',
    beats: [
      {
        headline: 'Wynwood gets the photos. Coral Gables gets the regulars.',
        description: 'Wynwood has 3x the social mentions of Coral Gables, but Coral Gables has 62% repeat rate vs 28% at Wynwood. Each shop has a personality—and not all attention converts to loyalty.',
      },
      {
        headline: 'Good matcha costs almost twice what it did. Pastry holds the margin.',
        description: 'Matcha cost per kg rose 85% from 2024 to 2026, squeezing latte margins from 72% to 58%. But pastry margins stayed steady at 65%. The business can\'t depend on matcha alone.',
      },
      {
        headline: '1 in 5 loyalty members live in Coconut Grove or South Miami. We have no shop there.',
        description: 'The data shows where loyal customers already live. Doral has the most social buzz but the lowest repeat rate and fewest loyalty members. The data points to where to grow, not the loudest noise.',
      },
    ],
  },
  {
    id: 'answer',
    title: 'The Answer',
    tagline: 'A growth plan built to last',
    beats: [
      {
        headline: 'Open in Coconut Grove next. Lead with pastry and the Brisa.',
        description: 'Coconut Grove is where 19% of loyalty members live today, with no shop within 15 minutes. This location would serve existing regulars, not chase a new trend.',
        isDecision: true,
      },
    ],
  },
]

// Sample chart data
const salesLineData = {
  labels: ['Jul 23', 'Oct 23', 'Jan 24', 'Apr 24', 'Jul 24', 'Oct 24', 'Jan 25', 'Apr 25', 'Jul 25', 'Oct 25', 'Jan 26', 'Apr 26', 'Jul 26', 'Oct 26'],
  datasets: [
    {
      label: 'Total Sales',
      data: [18, 22, 28, 35, 42, 55, 68, 85, 92, 110, 135, 160, 185, 215],
      borderColor: 'var(--matcha-600)',
      backgroundColor: 'rgba(94, 140, 58, 0.1)',
    },
  ],
}

const menuData = {
  labels: ['Brisa', 'Redland Strawberry', 'Matcha Croissant', 'Tres Leches', 'Key Cloud', 'Morning Tide', 'Pastelito Verde', 'Burnt Cheesecake', 'Bayfront Tonic', 'Noche Cookie'],
  datasets: [
    {
      label: 'Units',
      data: [1250, 650, 580, 420, 380, 340, 320, 310, 290, 280],
      backgroundColor: 'var(--matcha-600)',
    },
  ],
}
</script>

<template>
  <div class="story-page">
    <!-- Header -->
    <header class="story-header">
      <div class="header-content">
        <h1>Built to last</h1>
        <p class="subtitle">A growth plan for Matchita, a Miami matcha bakery</p>
        <div class="big-number">
          <div class="label">From pop-up to 5 shops in</div>
          <div class="value">36 months</div>
        </div>
        <p class="cta">But is it sustainable?</p>
      </div>
    </header>

    <!-- Progress Indicator -->
    <nav class="progress-nav">
      <button v-for="section in sections" :key="section.id" class="progress-link" @click="$el.scrollIntoView()">
        {{ section.title }}
      </button>
    </nav>

    <!-- Story Sections -->
    <main class="story-container">
      <!-- Section: The Question -->
      <section v-for="section in sections" :key="section.id" :class="['story-section', `section-${section.id}`]">
        <div class="section-header">
          <h2>{{ section.title }}</h2>
          <p class="section-tagline">{{ section.tagline }}</p>
        </div>

        <!-- Beats within section -->
        <article v-for="(beat, beatIdx) in section.beats" :key="beatIdx" :class="['beat', { 'is-opening': beat.isOpening, 'is-decision': beat.isDecision }]">
          <div class="beat-content">
            <h3>{{ beat.headline }}</h3>
            <p class="beat-text">{{ beat.description }}</p>
          </div>

          <div class="beat-chart">
            <!-- Sample charts -->
            <LineChart
              v-if="section.id === 'question' && beatIdx === 0"
              :labels="salesLineData.labels"
              :datasets="salesLineData.datasets"
              :height="350"
            />
            <BarChart
              v-else-if="section.id === 'investigation' && beatIdx === 0"
              :labels="menuData.labels"
              :datasets="menuData.datasets"
              :height="350"
            />
            <div v-else class="placeholder-chart">
              <p>{{ beat.headline }}</p>
            </div>
          </div>
        </article>
      </section>

      <!-- Growth Plan -->
      <section class="story-section section-plan">
        <div class="section-header">
          <h2>The Three-Step Plan</h2>
          <p class="section-tagline">Built to last, not built on a trend</p>
        </div>

        <div class="plan-container">
          <div class="plan-step">
            <div class="step-marker">Now</div>
            <div class="step-content">
              <h4>Open Coconut Grove</h4>
              <p>Next 6 months, led by pastry and the Brisa.</p>
              <p class="step-why"><strong>Why:</strong> 19% of loyalty members live there with no shop within 15 min.</p>
            </div>
          </div>

          <div class="step-arrow">→</div>

          <div class="plan-step">
            <div class="step-marker">Next</div>
            <div class="step-content">
              <h4>Lock in matcha, grow retail</h4>
              <p>Direct-from-farm yearly contract. Expand Casa Tin wholesale.</p>
              <p class="step-why"><strong>Why:</strong> Matcha costs up 85%, but pastry margins hold steady at 65%.</p>
            </div>
          </div>

          <div class="step-arrow">→</div>

          <div class="plan-step">
            <div class="step-marker">Later</div>
            <div class="step-content">
              <h4>"Beyond matcha" tea line</h4>
              <p>Hojicha and Japanese teas so we're a tea bakery, not a one-trend shop.</p>
              <p class="step-why"><strong>Why:</strong> Trends move; habits stay. Repeat customers are 58% of sales now.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Watch -->
      <section class="story-section section-watch">
        <div class="watch-content">
          <h3>What we'd watch</h3>
          <p>Early warning signs the trend is cooling:</p>
          <ul class="watch-list">
            <li>Repeat-customer share of sales dropping below 55%</li>
            <li>Matcha's share of drink sales falling below 50%</li>
            <li>New-customer spikes from posts getting smaller</li>
          </ul>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="story-footer">
      <div class="footer-content">
        <p>Ready to explore the data yourself?</p>
        <div class="footer-links">
          <a href="/explore" class="footer-link">Explore the data</a>
          <a href="/about" class="footer-link">About this data</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.story-page {
  background-color: var(--color-neutral-0);
  color: var(--color-neutral-900);
  min-height: 100vh;
}

/* Header */
.story-header {
  background: linear-gradient(135deg, var(--matcha-600), var(--matcha-900));
  color: white;
  padding: var(--space-24) var(--space-6);
  text-align: center;
}

.header-content h1 {
  color: white;
  margin: 0 0 var(--space-4) 0;
  font-size: var(--font-size-5xl);
}

.subtitle {
  font-size: var(--font-size-lg);
  margin: 0 0 var(--space-16) 0;
  opacity: 0.95;
}

.big-number {
  margin: var(--space-12) 0;
}

.big-number .label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  opacity: 0.9;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--space-2);
}

.big-number .value {
  font-size: var(--font-size-6xl);
  font-weight: var(--font-weight-black);
  font-family: var(--font-family-serif);
  margin: 0;
}

.cta {
  font-size: var(--font-size-2xl);
  margin: var(--space-6) 0 0 0;
  opacity: 0.9;
}

/* Progress Nav */
.progress-nav {
  position: sticky;
  top: 0;
  background-color: var(--color-neutral-0);
  border-bottom: 1px solid var(--color-neutral-200);
  padding: var(--space-4) var(--space-6);
  display: flex;
  gap: var(--space-2);
  overflow-x: auto;
  z-index: 10;
  box-shadow: var(--shadow-sm);
}

.progress-link {
  background: none;
  border: none;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-neutral-600);
  cursor: pointer;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.progress-link:hover {
  background-color: var(--color-neutral-100);
  color: var(--color-primary);
}

/* Story Container */
.story-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: var(--space-16) var(--space-6);
}

/* Story Section */
.story-section {
  margin-bottom: var(--space-24);
}

.section-header {
  margin-bottom: var(--space-12);
  padding-bottom: var(--space-8);
  border-bottom: 2px solid var(--matcha-300);
}

.section-header h2 {
  margin: 0 0 var(--space-3) 0;
  font-size: var(--font-size-4xl);
}

.section-tagline {
  margin: 0;
  font-size: var(--font-size-lg);
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}

/* Beat */
.beat {
  margin-bottom: var(--space-16);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-12);
  align-items: start;
}

.beat.is-opening,
.beat.is-decision {
  grid-template-columns: 1fr;
  margin-bottom: var(--space-20);
  background-color: var(--color-neutral-50);
  padding: var(--space-8);
  border-radius: var(--radius-xl);
  border-left: 4px solid var(--matcha-600);
}

.beat-content {
  padding: var(--space-6) 0;
}

.beat h3 {
  margin: 0 0 var(--space-4) 0;
  font-size: var(--font-size-2xl);
  line-height: var(--line-height-tight);
}

.beat-text {
  margin: 0;
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-neutral-700);
}

.beat-chart {
  background-color: var(--color-neutral-50);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  min-height: 350px;
}

.placeholder-chart {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 350px;
  background-color: var(--color-neutral-100);
  border-radius: var(--radius-lg);
  color: var(--color-neutral-500);
  text-align: center;
  padding: var(--space-6);
}

.placeholder-chart p {
  margin: 0;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

/* Plan Section */
.section-plan {
  margin-top: var(--space-24);
}

.plan-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-8);
  align-items: start;
  margin-top: var(--space-12);
}

.plan-step {
  background: var(--color-neutral-50);
  border: 2px solid var(--matcha-300);
  border-radius: var(--radius-xl);
  padding: var(--space-8);
  position: relative;
}

.step-marker {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-black);
  color: var(--matcha-600);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: var(--space-4);
}

.step-content h4 {
  margin: 0 0 var(--space-3) 0;
  font-size: var(--font-size-lg);
  font-family: var(--font-family-serif);
}

.step-content p {
  margin: 0 0 var(--space-4) 0;
  line-height: var(--line-height-relaxed);
  color: var(--color-neutral-700);
}

.step-why {
  font-size: var(--font-size-sm);
  color: var(--color-neutral-600);
  font-style: italic;
  margin-bottom: 0 !important;
}

.step-arrow {
  display: none;
  align-self: center;
  color: var(--matcha-300);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
}

@media (min-width: 769px) {
  .step-arrow {
    display: block;
  }
}

/* Watch Section */
.section-watch {
  background: var(--color-neutral-100);
  border-radius: var(--radius-xl);
  padding: var(--space-12) var(--space-8);
  margin-top: var(--space-24);
}

.watch-content h3 {
  margin: 0 0 var(--space-4) 0;
  font-size: var(--font-size-2xl);
}

.watch-content > p {
  margin: 0 0 var(--space-6) 0;
  color: var(--color-neutral-700);
}

.watch-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.watch-list li {
  padding: var(--space-3) 0;
  padding-left: var(--space-6);
  position: relative;
  color: var(--color-neutral-700);
}

.watch-list li:before {
  content: '→';
  position: absolute;
  left: 0;
  color: var(--matcha-600);
  font-weight: bold;
}

/* Footer */
.story-footer {
  background-color: var(--matcha-100);
  padding: var(--space-12) var(--space-6);
  text-align: center;
  border-top: 2px solid var(--matcha-300);
  margin-top: var(--space-24);
}

.footer-content p {
  margin: 0 0 var(--space-6) 0;
  font-size: var(--font-size-lg);
  color: var(--color-neutral-900);
}

.footer-links {
  display: flex;
  gap: var(--space-6);
  justify-content: center;
  flex-wrap: wrap;
}

.footer-link {
  display: inline-block;
  padding: var(--space-3) var(--space-6);
  background-color: var(--matcha-600);
  color: white;
  border-radius: var(--radius-lg);
  font-weight: var(--font-weight-semibold);
  transition: all var(--transition-fast);
  text-decoration: none;
}

.footer-link:hover {
  background-color: var(--matcha-900);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

/* Responsive */
@media (max-width: 1024px) {
  .plan-container {
    grid-template-columns: 1fr;
  }

  .step-arrow {
    display: none;
  }
}

@media (max-width: 768px) {
  .story-header {
    padding: var(--space-16) var(--space-4);
  }

  .header-content h1 {
    font-size: var(--font-size-4xl);
  }

  .big-number .value {
    font-size: var(--font-size-4xl);
  }

  .beat {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }

  .progress-nav {
    overflow-x: auto;
  }

  .story-container {
    padding: var(--space-8) var(--space-4);
  }

  .section-header {
    margin-bottom: var(--space-8);
  }

  .section-header h2 {
    font-size: var(--font-size-2xl);
  }

  .plan-container {
    gap: var(--space-4);
  }

  .plan-step {
    padding: var(--space-6);
  }
}
</style>
