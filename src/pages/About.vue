<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => router.push('/')
const goExplore = () => router.push('/explore')
</script>

<template>
  <div class="about-page">
    <!-- Header -->
    <header class="about-header">
      <div class="header-content">
        <div class="nav-top">
          <button class="nav-link" @click="goHome">← Back to story</button>
          <button class="nav-link" @click="goExplore">Explore the data</button>
        </div>
        <h1>About This Data</h1>
        <p class="subtitle">What's real, what's invented, and why we built this story</p>
      </div>
    </header>

    <!-- Content -->
    <main class="about-content">
      <div class="content-container">
        <!-- Real vs Invented Section -->
        <section class="section">
          <h2>What's Real vs. Invented</h2>

          <div class="reality-grid">
            <div class="reality-box real">
              <h3>✓ Real</h3>
              <ul>
                <li><strong>Matchita concept:</strong> A fictional matcha bakery in Miami used as a narrative case study</li>
                <li><strong>Business structure:</strong> The model of a founder scaling from pop-ups to multiple locations is realistic</li>
                <li><strong>Data patterns:</strong> The growth curves, seasonal fluctuations, and cohort retention patterns reflect real SaaS/retail business dynamics</li>
                <li><strong>Challenges shown:</strong> Rising input costs, the volatility of viral marketing, and the importance of repeat customers are real business pressures</li>
              </ul>
            </div>

            <div class="reality-box invented">
              <h3>🎨 Invented</h3>
              <ul>
                <li><strong>All specific numbers:</strong> Revenue figures, customer counts, and dates are entirely fictional</li>
                <li><strong>All people and locations:</strong> Founder Camila Reyes, shop names, and Miami neighborhoods are created for this story</li>
                <li><strong>All products:</strong> Menu items, drink names, and pastry offerings are made up</li>
                <li><strong>All customer data:</strong> Cohorts, loyalty members, and customer segments are simulated</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Why This Format Section -->
        <section class="section">
          <h2>Why We Built This Story</h2>
          <p>
            This data story is designed to teach how to tell a compelling narrative with data. Rather than a dry dashboard, we arranged the data into a narrative arc:
          </p>
          <ol class="narrative-steps">
            <li><strong>The Question:</strong> Is this growth real or just a trend?</li>
            <li><strong>What the Data Says:</strong> Five layers of investigation into revenue drivers, customer behavior, and business resilience</li>
            <li><strong>The Reality Check:</strong> Real constraints—costs rising, attention shifting, market limits</li>
            <li><strong>The Answer:</strong> A growth strategy that leans on fundamentals, not hype</li>
          </ol>
        </section>

        <!-- Data Methodology Section -->
        <section class="section">
          <h2>Data Methodology</h2>
          <p>
            All data was generated to be <em>plausibly realistic</em> while remaining entirely fictional:
          </p>
          <ul class="methodology-list">
            <li><strong>Time series:</strong> Quarterly data from Jul 2023 to Nov 2026 with realistic growth curves and seasonality</li>
            <li><strong>Multi-location:</strong> Five shops opening at different times, each with distinct characteristics and growth patterns</li>
            <li><strong>Customer behavior:</strong> Cohorts with retention curves reflecting the difference between viral acquisition and habit formation</li>
            <li><strong>Financial constraints:</strong> Input cost inflation and margin compression that mirror real market pressures</li>
            <li><strong>Noise and variation:</strong> Random daily fluctuations, social media spikes, and seasonal patterns to avoid too-perfect trends</li>
          </ul>
        </section>

        <!-- How to Use Section -->
        <section class="section">
          <h2>How to Use This Data</h2>
          <p>
            This story is a <strong>teaching tool</strong>, not a template. You can:
          </p>
          <ul>
            <li>Study how narrative structure makes data more memorable</li>
            <li>See how to arrange multiple visualizations into a coherent argument</li>
            <li>Learn how filtering and interactivity guide the reader through evidence</li>
            <li>Use the <router-link to="/explore">Explore page</router-link> to test hypotheses against the full dataset</li>
          </ul>
        </section>

        <!-- Credits Section -->
        <section class="section">
          <h2>Built With</h2>
          <ul>
            <li><strong>Vue 3:</strong> Component framework</li>
            <li><strong>Vite:</strong> Build tool</li>
            <li><strong>Chart.js:</strong> Data visualization</li>
            <li><strong>TypeScript:</strong> Type safety</li>
          </ul>
        </section>

        <!-- Questions Section -->
        <section class="section faq">
          <h2>Questions?</h2>
          <p>
            This data story was created as a demonstration of narrative design with data. All numbers are fictional. The business dynamics are realistic; the specific figures are invented for storytelling purposes.
          </p>
          <p>
            To explore the full dataset, visit the <router-link to="/explore">Explore page</router-link>.
          </p>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
.about-page {
  background-color: var(--color-neutral-0);
  color: var(--color-neutral-900);
  min-height: 100vh;
}

.about-header {
  background: linear-gradient(135deg, var(--matcha-600), var(--matcha-900));
  color: white;
  padding: var(--space-24) var(--space-6);
}

.header-content {
  max-width: 900px;
  margin: 0 auto;
}

.nav-top {
  display: flex;
  gap: var(--space-4);
  margin-bottom: var(--space-12);
  font-size: var(--font-size-sm);
}

.nav-link {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  cursor: pointer;
  font-size: var(--font-size-sm);
  transition: background 0.2s;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.3);
}

.about-header h1 {
  margin: 0 0 var(--space-4) 0;
  font-size: var(--font-size-5xl);
  font-family: var(--font-family-serif);
}

.subtitle {
  margin: 0;
  font-size: var(--font-size-lg);
  opacity: 0.95;
}

.about-content {
  padding: var(--space-24) var(--space-6);
}

.content-container {
  max-width: 900px;
  margin: 0 auto;
}

.section {
  margin-bottom: var(--space-24);
}

.section h2 {
  margin: 0 0 var(--space-8) 0;
  font-size: var(--font-size-3xl);
  font-family: var(--font-family-serif);
  color: var(--matcha-900);
  border-bottom: 2px solid var(--matcha-300);
  padding-bottom: var(--space-4);
}

.section p,
.section ul,
.section ol {
  margin: var(--space-4) 0;
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-neutral-700);
}

.section ul,
.section ol {
  padding-left: var(--space-6);
}

.section li {
  margin-bottom: var(--space-3);
}

.reality-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
  margin-top: var(--space-8);
}

.reality-box {
  padding: var(--space-8);
  border-radius: var(--radius-lg);
  border-left: 4px solid;
}

.reality-box.real {
  background-color: rgba(94, 140, 58, 0.05);
  border-left-color: var(--matcha-600);
}

.reality-box.invented {
  background-color: rgba(47, 74, 42, 0.05);
  border-left-color: var(--matcha-900);
}

.reality-box h3 {
  margin: 0 0 var(--space-4) 0;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
}

.reality-box ul {
  margin: 0;
  padding-left: var(--space-5);
}

.reality-box li {
  margin-bottom: var(--space-3);
  font-size: var(--font-size-sm);
}

.narrative-steps {
  margin: var(--space-6) 0;
}

.narrative-steps li {
  margin-bottom: var(--space-4);
}

.methodology-list {
  margin: var(--space-6) 0;
}

.methodology-list li {
  margin-bottom: var(--space-4);
}

.faq {
  background-color: var(--color-neutral-50);
  padding: var(--space-8);
  border-radius: var(--radius-lg);
  border-left: 4px solid var(--matcha-600);
}

.faq h2 {
  border-bottom-color: var(--matcha-300);
}

.section a {
  color: var(--matcha-600);
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
}

.section a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .about-header h1 {
    font-size: var(--font-size-3xl);
  }

  .reality-grid {
    grid-template-columns: 1fr;
  }

  .section h2 {
    font-size: var(--font-size-2xl);
  }
}
</style>
