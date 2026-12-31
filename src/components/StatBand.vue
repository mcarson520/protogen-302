<template>
  <section class="stat-band" style="background-color: var(--forest)">
    <div class="stat-band-container">
      <h2 class="stat-band-title">What if matcha is just a phase?</h2>

      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-number" style="color: var(--matcha)">5</div>
          <div class="stat-label" style="color: var(--white)">
            shops across Miami, up from a weekend pop-up
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-number" style="color: var(--matcha)">$310k</div>
          <div class="stat-label" style="color: var(--white)">
            in sales a month, up from $18k
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-number" style="color: var(--matcha)">58%</div>
          <div class="stat-label" style="color: var(--white)">
            of sales now come from repeat customers
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-number" style="color: var(--matcha)">10 yrs</div>
          <div class="stat-label" style="color: var(--white)">
            is the lease waiting for a signature on shop #6
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// No script needed
</script>

<style scoped>
.stat-band {
  width: 100%;
  padding: clamp(56px, 7vw, 104px) clamp(20px, 5.5vw, 80px);
}

.stat-band-container {
  max-width: 1280px;
  margin: 0 auto;
}

.stat-band-title {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(36px, 4.6vw, 64px);
  line-height: 1.06;
  letter-spacing: -0.015em;
  color: var(--white);
  margin: 0 0 3rem 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.stat-number {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(56px, 6.4vw, 92px);
  line-height: 0.9;
  letter-spacing: 0;
  font-variation-settings: 'opsz' 40;
  margin: 0;
}

.stat-label {
  font-family: var(--font-family-sans);
  font-size: 17px;
  line-height: 1.6;
  margin: 0;
  max-width: 52ch;
}
</style>
