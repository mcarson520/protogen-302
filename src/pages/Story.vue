<script setup lang="ts">
import { ref } from 'vue'
import LineChart from '../components/charts/LineChart.vue'
import BarChart from '../components/charts/BarChart.vue'

const selectedLocation = ref('all')
const selectedView = ref<'units' | 'revenue'>('units')

const beats = [
  {
    id: 1,
    chapter: 'Hook',
    headline: 'From pop-up to five shops in under three years.',
    description: 'Matchita started as weekend pop-ups in mid-2023 and grew to 5 locations by 2026.',
  },
  {
    id: 2,
    chapter: 'What sells',
    headline: 'Iced matcha is the front door. Pastry is the living room.',
    description: 'Drinks bring people in, but pastries drive the ticket value.',
  },
  {
    id: 3,
    chapter: 'What sells',
    headline: '6 in 10 orders pair a drink with something baked.',
    description: 'The matcha croissant is the top pairing across all locations.',
  },
  {
    id: 4,
    chapter: 'Seasons',
    headline: 'Miami has three seasons: tourist, heat and storm.',
    description: 'Sales patterns shift dramatically with tourist season, summer heat, and holiday peaks.',
  },
  {
    id: 5,
    chapter: 'Social',
    headline: 'A viral video can triple a weekend. Two weeks later it\'s gone.',
    description: 'Social spikes are dramatic but temporary—only the ones that convert to regulars matter.',
  },
  {
    id: 6,
    chapter: 'Social',
    headline: 'The posts that matter are the ones people come back for.',
    description: 'Pastelito Verde had a small spike but 41% came back; Ube Nube had 180% lift but only 9% returned.',
  },
  {
    id: 7,
    chapter: 'Built to last',
    headline: 'The hype faded. Our regulars didn\'t.',
    description: 'Repeat customers now make up 58% of sales, up from 35% in 2024.',
  },
  {
    id: 8,
    chapter: 'Shops',
    headline: 'Wynwood gets the photos. Coral Gables gets the regulars.',
    description: 'Each shop has a distinct personality: Wynwood is viral, Coral Gables is loyal.',
  },
  {
    id: 9,
    chapter: 'Costs',
    headline: 'Good matcha costs almost twice what it did. Pastry holds the margin.',
    description: 'Matcha costs rose 85%, squeezing latte margins from 72% to 58%. Pastry margin stays steady.',
  },
  {
    id: 10,
    chapter: 'Where next',
    headline: '1 in 5 loyalty members lives in Coconut Grove or South Miami. We have no shop there.',
    description: 'The data points to where loyal customers already live, not where the buzz is loudest.',
  },
  {
    id: 11,
    chapter: 'Where next',
    headline: 'Open in Coconut Grove next. Lead with pastry and the Brisa.',
    description: 'Compare candidate neighborhoods and weigh the trade-offs yourself.',
  },
  {
    id: 12,
    chapter: 'The plan',
    headline: 'Built to last, not built on a trend.',
    description: 'A 3-step growth plan that bakes in everything we learned.',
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
        <p class="tagline">A growth plan for Matchita, a Miami matcha bakery</p>
        <div class="big-number">
          <div class="label">From pop-up to 5 shops in</div>
          <div class="value">36 months</div>
        </div>
      </div>
    </header>

    <!-- Chapter Bar -->
    <nav class="chapter-bar">
      <button v-for="beat in beats" :key="beat.id" class="chapter-link" @click="$el.scrollIntoView()">
        {{ beat.chapter }}
      </button>
    </nav>

    <!-- Beats -->
    <main class="beats-container">
      <section v-for="beat in beats" :key="beat.id" class="beat">
        <div class="beat-content">
          <div class="beat-label">{{ beat.id }} / {{ beats.length }}</div>
          <h2>{{ beat.headline }}</h2>
          <p class="beat-description">{{ beat.description }}</p>
        </div>

        <div class="beat-chart">
          <!-- Sample charts for different beats -->
          <LineChart
            v-if="beat.id === 1"
            :labels="salesLineData.labels"
            :datasets="salesLineData.datasets"
            :height="350"
          />
          <BarChart
            v-else-if="beat.id === 2"
            :labels="menuData.labels"
            :datasets="menuData.datasets"
            :height="350"
          />
          <div v-else class="placeholder-chart">
            <p>Chart {{ beat.id }}: {{ beat.headline }}</p>
          </div>
        </div>
      </section>

      <!-- Growth Plan -->
      <section class="beat growth-plan">
        <div class="beat-content">
          <div class="beat-label">12 / 12</div>
          <h2>Built to last, not built on a trend.</h2>
          <p class="beat-description">A 3-step growth plan that bakes in everything we learned.</p>
        </div>

        <div class="plan-steps">
          <div class="plan-step">
            <h3>Now</h3>
            <p><strong>Open Coconut Grove</strong> in the next 6 months, led by pastry + the Brisa.</p>
            <p class="plan-reason">Why? 19% of loyalty members live there, with no shop within 15 min.</p>
          </div>
          <div class="plan-step">
            <h3>Next</h3>
            <p><strong>Lock in matcha supply</strong> with a direct-from-farm yearly contract. Grow <strong>Casa Tin</strong> retail.</p>
            <p class="plan-reason">Why? Matcha costs are up 85%; pastry's steady margins protect growth.</p>
          </div>
          <div class="plan-step">
            <h3>Later</h3>
            <p><strong>"Beyond matcha" tea line</strong> (roasted hojicha, other Japanese teas) so Matchita is a tea bakery, not a one-trend shop.</p>
            <p class="plan-reason">Why? Trends move; habits stay. Repeat customers are 58% of sales now.</p>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="story-footer">
      <p><strong>What we'd watch:</strong> repeat-customer share dropping, matcha's share of drink sales falling below 50%, or new-customer spikes from posts getting smaller.</p>
      <div class="footer-links">
        <a href="/explore">Explore the data</a>
        <a href="/about">About this data</a>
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

.story-header {
  background: linear-gradient(135deg, var(--matcha-600), var(--matcha-900));
  color: white;
  padding: var(--space-20) var(--space-6);
  text-align: center;
}

.header-content h1 {
  color: white;
  margin-bottom: var(--space-4);
}

.tagline {
  font-size: var(--font-size-lg);
  margin-bottom: var(--space-12);
  opacity: 0.95;
}

.big-number {
  margin-top: var(--space-12);
}

.big-number .label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  opacity: 0.9;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.big-number .value {
  font-size: var(--font-size-6xl);
  font-weight: var(--font-weight-black);
  font-family: var(--font-family-serif);
}

.chapter-bar {
  position: sticky;
  top: 0;
  background-color: var(--color-neutral-0);
  border-bottom: 1px solid var(--color-neutral-200);
  padding: var(--space-4) var(--space-6);
  display: flex;
  gap: var(--space-4);
  overflow-x: auto;
  z-index: 10;
  box-shadow: var(--shadow-sm);
}

.chapter-link {
  background: none;
  border: none;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-neutral-600);
  cursor: pointer;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.chapter-link:hover {
  background-color: var(--color-neutral-100);
  color: var(--color-primary);
}

.beats-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-12) var(--space-6);
}

.beat {
  margin-bottom: var(--space-20);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-12);
  align-items: start;
}

.beat-content {
  padding: var(--space-6);
}

.beat-label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-neutral-500);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--space-3);
}

.beat h2 {
  margin-bottom: var(--space-4);
  line-height: var(--line-height-tight);
}

.beat-description {
  font-size: var(--font-size-lg);
  color: var(--color-neutral-600);
  line-height: var(--line-height-relaxed);
}

.beat-chart {
  background-color: var(--color-neutral-50);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  min-height: 350px;
}

.placeholder-chart {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 350px;
  background-color: var(--color-neutral-100);
  border-radius: var(--radius-lg);
  color: var(--color-neutral-500);
  text-align: center;
}

.placeholder-chart p {
  margin: 0;
  font-size: var(--font-size-sm);
}

.growth-plan {
  grid-column: 1 / -1;
  margin-top: var(--space-20);
}

.plan-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-8);
  margin-top: var(--space-8);
}

.plan-step {
  background: var(--color-neutral-50);
  border: 2px solid var(--matcha-300);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
}

.plan-step h3 {
  color: var(--matcha-600);
  margin-bottom: var(--space-3);
}

.plan-step p {
  margin-bottom: var(--space-3);
  line-height: var(--line-height-relaxed);
}

.plan-reason {
  font-size: var(--font-size-sm);
  color: var(--color-neutral-500);
  font-style: italic;
  margin-bottom: 0 !important;
}

.story-footer {
  background-color: var(--color-neutral-100);
  padding: var(--space-12) var(--space-6);
  text-align: center;
  border-top: 1px solid var(--color-neutral-200);
}

.footer-links {
  display: flex;
  gap: var(--space-6);
  justify-content: center;
  margin-top: var(--space-6);
}

.footer-links a {
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
  transition: color var(--transition-fast);
}

.footer-links a:hover {
  color: var(--color-primary-dark);
}

/* Responsive */
@media (max-width: 768px) {
  .beat {
    grid-template-columns: 1fr;
  }

  .big-number .value {
    font-size: var(--font-size-4xl);
  }

  .chapter-bar {
    overflow-x: auto;
  }

  .plan-steps {
    grid-template-columns: 1fr;
  }
}
</style>
