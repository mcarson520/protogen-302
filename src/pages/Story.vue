<script setup lang="ts">
import { ref } from 'vue'
import StoryNav from '../components/StoryNav.vue'
import HeroSection from '../components/HeroSection.vue'
import StatBand from '../components/StatBand.vue'
import QuestionSection from '../components/QuestionSection.vue'
import DataSection from '../components/DataSection.vue'
import PairingSection from '../components/PairingSection.vue'
import BakerySection from '../components/BakerySection.vue'
import SeasonsSection from '../components/SeasonsSection.vue'
import ViralSection from '../components/ViralSection.vue'
import PostsSection from '../components/PostsSection.vue'
import PhaseSection from '../components/PhaseSection.vue'
import RealitySection from '../components/RealitySection.vue'
import CostSection from '../components/CostSection.vue'
import AnswerSection from '../components/AnswerSection.vue'
import WhereSection from '../components/WhereSection.vue'
import PlanSection from '../components/PlanSection.vue'
import LineChart from '../components/charts/LineChart.vue'
import BarChart from '../components/charts/BarChart.vue'
import ScatterChart from '../components/charts/ScatterChart.vue'
import { useMatchitaData } from '../composables/useMatchitaData'
import { getPhotoUrl } from '../data/photos'

interface BeatConfig {
  headline: string
  description: string
  chartType: string
  dataKey: string
  isOpening?: boolean
  isDecision?: boolean
  hasInteraction?: boolean
  interaction?: string
}

const { beat2Data, beat3Data, beat56Data, beat7Data, beat8Data, beat9Data, beat10Data, beat11Data } = useMatchitaData()

// Load data
const data2 = ref(beat2Data())
const data3 = ref(beat3Data())
const data5 = ref(beat56Data())
const data7 = ref(beat7Data())
const data8 = ref(beat8Data())
const data9 = ref(beat9Data())
const data10 = ref(beat10Data())
const data11 = ref(beat11Data())

const sections: Array<{
  id: string
  title: string
  tagline: string
  beats: BeatConfig[]
}> = [
  {
    id: 'question',
    title: 'The Question',
    tagline: 'What if matcha is just a phase?',
    beats: [
      {
        headline: 'From pop-up to five shops in under three years.',
        description: 'In 36 months, Matchita grew from weekend Instagram pop-ups to 5 locations across Miami with ~40 staff. But founder Camila Reyes is about to sign a 10-year lease for location #6. Before she does, she needs to know: is this growth real and sustainable, or riding a trend?',
        isOpening: true,
        chartType: 'line',
        dataKey: 'data1',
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
        chartType: 'bar',
        dataKey: 'data2',
      },
      {
        headline: '6 in 10 orders pair a drink with something baked.',
        description: 'The Matcha Croissant is the most popular pairing. This isn\'t a matcha shop—it\'s a tea bakery.',
        chartType: 'bar',
        dataKey: 'data3',
      },
      {
        headline: 'A viral video can triple a weekend. Two weeks later it\'s gone.',
        description: 'The Ube Nube had 2.1M views in April 2025, lifted sales 180%, and then disappeared. Only 9% of the new customers came back.',
        chartType: 'line',
        dataKey: 'data5-daily',
        hasInteraction: true,
        interaction: 'info about viral posts',
      },
      {
        headline: 'The posts that matter are the ones people come back for.',
        description: 'Pastelito Verde had a small 35% spike—but 41% of the new customers returned within 60 days and it became a permanent top-5 item. Big spikes matter less than conversion to repeat customers.',
        chartType: 'scatter',
        dataKey: 'data5-scatter',
      },
      {
        headline: 'The hype faded. Our regulars didn\'t.',
        description: 'Of customers who first came during a viral week, only 11% still buy at 12 months. Those who came during regular weeks? 46% are still here. Repeat customers now make up 58% of sales, up from 35% in 2024.',
        chartType: 'line',
        dataKey: 'data7',
        hasInteraction: true,
        interaction: 'toggle viral vs regular',
      },
    ],
  },
  {
    id: 'reality',
    title: 'The Reality Check',
    tagline: 'Constraints that shape the next move',
    beats: [
      {
        headline: 'Each shop has a personality—and not all attention converts to loyalty.',
        description: 'Wynwood has 3x the social mentions of Coral Gables, but Coral Gables has 62% repeat rate vs 28% at Wynwood. Shop personalities matter.',
        chartType: 'bar',
        dataKey: 'data8',
      },
      {
        headline: 'Good matcha costs almost twice what it did. Pastry holds the margin.',
        description: 'Matcha cost per kg rose 85% from 2024 to 2026, squeezing latte margins from 72% to 58%. But pastry margins stayed steady at 65%. The business can\'t depend on matcha alone.',
        chartType: 'line',
        dataKey: 'data9',
      },
      {
        headline: '1 in 5 loyalty members live in Coconut Grove or South Miami. We have no shop there.',
        description: 'The data shows where loyal customers already live. Doral has the most social buzz but the lowest repeat rate and fewest loyalty members. The data points to where to grow, not the loudest noise.',
        chartType: 'bar',
        dataKey: 'data10',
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
        chartType: 'bar',
        dataKey: 'data11',
        hasInteraction: true,
        interaction: 'compare neighborhoods',
      },
    ],
  },
]
</script>

<template>
  <div class="story-page">
    <!-- New Navigation -->
    <StoryNav />

    <!-- Hero Section -->
    <HeroSection />

    <!-- Stat Band -->
    <StatBand />

    <!-- Question Section -->
    <QuestionSection />

    <!-- Data/What People Buy Section -->
    <DataSection />

    <!-- Pairing Section -->
    <PairingSection />

    <!-- Bakery Section -->
    <BakerySection />

    <!-- Seasons Section -->
    <SeasonsSection :photo="getPhotoUrl('seasons')" />

    <!-- Viral Section -->
    <ViralSection :photo="getPhotoUrl('ube-nube')" />

    <!-- Posts That Stick Section -->
    <PostsSection :photo="getPhotoUrl('pastelito-verde')" />

    <!-- Phase Section -->
    <PhaseSection :photo="getPhotoUrl('whisk')" />

    <!-- Reality Section (Shops) -->
    <RealitySection />

    <!-- Cost Section -->
    <CostSection />

    <!-- Answer Section -->
    <AnswerSection />

    <!-- Where Section -->
    <WhereSection />

    <!-- Plan Section (includes Plan, Watch List, Footer) -->
    <PlanSection />

    <!-- Story Sections -->
    <main class="story-container">
      <!-- Sections with beats -->
      <section v-for="section in sections.filter(s => s.id !== 'question')" :key="section.id" :id="section.id === 'investigation' ? 'start' : section.id" :class="['story-section', `section-${section.id}`]">
        <div class="section-header">
          <h2>{{ section.title }}</h2>
          <p class="section-tagline">{{ section.tagline }}</p>
        </div>

        <!-- Regular beats for all other sections -->
        <template>
          <article v-for="(beat, beatIdx) in section.beats" :key="beatIdx" :class="['beat', { 'is-opening': beat.isOpening, 'is-decision': beat.isDecision }]" v-show="!beat.isOpening">
            <div class="beat-content">
              <h3>{{ beat.headline }}</h3>
              <p class="beat-text">{{ beat.description }}</p>
              <div v-if="beat.hasInteraction" class="beat-interaction">
                <small>💡 {{ beat.interaction }}</small>
              </div>
            </div>

            <div class="beat-chart">
              <!-- Line charts -->
              <LineChart
                v-if="beat.chartType === 'line' && beat.dataKey === 'data5-daily'"
                :labels="data5.daily.labels"
                :datasets="data5.daily.datasets"
                :height="350"
              />
            <LineChart
              v-else-if="beat.chartType === 'line' && beat.dataKey === 'data7'"
              :labels="data7.labels"
              :datasets="data7.datasets"
              :height="350"
            />
            <LineChart
              v-else-if="beat.chartType === 'line' && beat.dataKey === 'data9'"
              :labels="data9.labels"
              :datasets="data9.datasets"
              :height="350"
            />

            <!-- Bar charts -->
            <BarChart
              v-if="beat.chartType === 'bar' && beat.dataKey === 'data2'"
              :labels="data2.labels"
              :datasets="data2.datasets"
              :height="350"
            />
            <BarChart
              v-else-if="beat.chartType === 'bar' && beat.dataKey === 'data3'"
              :labels="data3.labels"
              :datasets="data3.datasets"
              :height="350"
            />
            <BarChart
              v-else-if="beat.chartType === 'bar' && beat.dataKey === 'data8'"
              :labels="data8.labels"
              :datasets="data8.datasets"
              :height="350"
              hasSecondaryAxis
            />
            <BarChart
              v-else-if="beat.chartType === 'bar' && beat.dataKey === 'data10'"
              :labels="data10.labels"
              :datasets="data10.datasets"
              :height="350"
            />
            <BarChart
              v-else-if="beat.chartType === 'bar' && beat.dataKey === 'data11'"
              :labels="data11.ranked.map(c => c.name)"
              :datasets="[{
                label: 'Loyalty Members',
                data: data11.ranked.map(c => c.loyalty),
                backgroundColor: 'var(--matcha-600)'
              }]"
              :height="350"
            />

            <!-- Scatter chart -->
            <ScatterChart
              v-else-if="beat.chartType === 'scatter' && beat.dataKey === 'data5-scatter'"
              xLabel="Sales Lift (%)"
              yLabel="Customers Who Returned (%)"
              :datasets="data5.scatter.datasets"
              :height="350"
            />

            <!-- Placeholder -->
            <div v-else class="placeholder-chart">
              <p>{{ beat.headline }}</p>
            </div>
          </div>
          </article>
        </template>
      </section>

      <!-- Growth Plan -->
      <section class="story-section section-plan" id="plan">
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
              <p class="step-why"><strong>Why:</strong> 19% of loyalty members live there with no shop within 15 min. <a href="#beat10">See beat 10</a></p>
            </div>
          </div>

          <div class="step-arrow">→</div>

          <div class="plan-step">
            <div class="step-marker">Next</div>
            <div class="step-content">
              <h4>Lock in matcha, grow retail</h4>
              <p>Direct-from-farm yearly contract. Expand Casa Tin wholesale.</p>
              <p class="step-why"><strong>Why:</strong> Matcha costs up 85%, but pastry margins hold steady. <a href="#beat9">See beat 9</a></p>
            </div>
          </div>

          <div class="step-arrow">→</div>

          <div class="plan-step">
            <div class="step-marker">Later</div>
            <div class="step-content">
              <h4>"Beyond matcha" tea line</h4>
              <p>Hojicha and Japanese teas so we're a tea bakery, not a one-trend shop.</p>
              <p class="step-why"><strong>Why:</strong> Trends move; habits stay. Repeat customers are 58% of sales. <a href="#beat7">See beat 7</a></p>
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
  scroll-margin-top: 72px;
  animation: fadeInUp 0.6s ease-out;
}

[id] {
  scroll-margin-top: 72px;
}

.section-header {
  margin-bottom: var(--space-12);
  padding-bottom: var(--space-8);
  border-bottom: 2px solid var(--matcha-300);
  animation: slideInLeft 0.5s ease-out;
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
  animation: fadeInUp 0.6s ease-out;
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
  margin: 0 0 var(--space-3) 0;
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-neutral-700);
}

.beat-interaction {
  margin-top: var(--space-4);
  padding: var(--space-3) var(--space-4);
  background-color: rgba(242, 120, 159, 0.1);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  color: var(--color-neutral-700);
}

.beat-chart {
  background-color: var(--color-neutral-50);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  min-height: 350px;
  transition: box-shadow var(--transition-fast), transform var(--transition-fast);
}

.beat:hover .beat-chart {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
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
  animation: scaleIn 0.5s ease-out;
  animation-fill-mode: both;
  transition: box-shadow var(--transition-fast), border-color var(--transition-fast);
}

.plan-step:nth-child(1) {
  animation-delay: 0s;
}

.plan-step:nth-child(3) {
  animation-delay: 0.1s;
}

.plan-step:nth-child(5) {
  animation-delay: 0.2s;
}

.plan-step:hover {
  border-color: var(--matcha-600);
  box-shadow: 0 8px 24px rgba(94, 140, 58, 0.12);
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

.step-why a {
  color: var(--matcha-600);
  text-decoration: underline;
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
  animation: slideInLeft 0.6s ease-out;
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
  transition: transform var(--transition-fast);
}

.watch-list li:hover {
  transform: translateX(4px);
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
  animation: fadeIn 0.6s ease-out;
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
  transform: translateY(0);
}

.footer-link:hover {
  background-color: var(--matcha-900);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(47, 74, 42, 0.2);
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
    margin-bottom: var(--space-12);
  }

  .beat-content {
    padding: 0;
  }

  .beat h3 {
    font-size: var(--font-size-xl);
  }

  .beat-chart {
    background-color: white;
    border-radius: 0;
    padding: 0;
    min-height: auto;
    margin: 0 -1rem;
  }

  .progress-nav {
    overflow-x: auto;
  }

  .story-container {
    padding: var(--space-6) var(--space-4);
  }

  .section-header {
    margin-bottom: var(--space-8);
  }

  .section-header h2 {
    font-size: var(--font-size-2xl);
  }

  .plan-container {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }

  .plan-step {
    padding: var(--space-6);
  }
}
</style>
