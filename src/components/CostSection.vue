<template>
  <section id="cost" class="cost">
    <div class="cost__inner">
      <div>
        <p class="cost__stat">+85%</p>
        <h2 class="cost__headline">Good matcha costs almost twice what it did. Pastry holds the margin.</h2>
        <p class="cost__text">A kilo went from about $180 in early 2024 to $333 in late 2026. Lattes took the hit. Pastry didn’t move.</p>
      </div>

      <div>
        <p class="cost__title">What’s left from each sale, after ingredients</p>
        <!-- The chart runs from 76% (top) to 54% (bottom) -->
        <div class="cost__chart">
          <span class="cost__end cost__end--left cost__end--latte24"><b>72%</b>Latte</span>
          <span class="cost__end cost__end--left cost__end--pastry"><b>65%</b>Pastry</span>
          <svg class="cost__lines" viewBox="0 0 100 220" preserveAspectRatio="none" role="img" aria-label="Latte margin fell from 72 percent in 2024 to 58 percent in 2026. Pastry margin stayed at 65 percent.">
            <line class="is-pastry" x1="0" y1="110" x2="100" y2="110" />
            <line class="is-latte" x1="0" y1="40" x2="100" y2="180" />
          </svg>
          <span class="cost__end cost__end--right cost__end--pastry"><b>65%</b>Pastry</span>
          <span class="cost__end cost__end--right cost__end--latte26"><b>58%</b>Latte</span>
          <span class="cost__year cost__year--start">2024</span>
          <span class="cost__year cost__year--end">2026</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cost { width: 100%; box-sizing: border-box; padding: 80px; background: #f8c765; color: #22371f; font-family: 'DM Sans', sans-serif; }
.cost__inner { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 96px; align-items: center; max-width: 1280px; margin: 0 auto; }
.cost__stat { margin: 0 0 16px; font-family: Fraunces, Georgia, serif; font-size: 96px; line-height: 88px; font-weight: 700; letter-spacing: 0; font-variation-settings: 'opsz' 40; }
.cost__headline { margin: 0; text-wrap: balance; max-width: 540px; font-family: Fraunces, Georgia, serif; font-size: 42px; line-height: 47px; font-weight: 700; letter-spacing: -0.015em; color: #22371f; }
.cost__text { margin: 20px 0 0; max-width: 480px; font-size: 18px; line-height: 29px; }

.cost__title { margin: 0 0 16px; font-size: 16px; line-height: 22px; font-weight: 600; }
.cost__chart { position: relative; height: 320px; margin: 0 84px 36px; }
.cost__lines { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.cost__lines line { stroke-width: 10; vector-effect: non-scaling-stroke; }
.cost__lines .is-pastry { stroke: #2f4a2a; }
.cost__lines .is-latte { stroke: #b23a2a; }
.cost__end { position: absolute; font-size: 16px; line-height: 20px; transform: translateY(-50%); }
.cost__end b { display: block; font-size: 24px; line-height: 28px; font-weight: 700; }
.cost__end--left { right: 100%; margin-right: 16px; text-align: right; }
.cost__end--right { left: 100%; margin-left: 16px; }
.cost__end--latte24 { top: 18.2%; }
.cost__end--pastry { top: 50%; }
.cost__end--latte26 { top: 81.8%; color: #8f2a1c; }
.cost__year { position: absolute; top: 100%; margin-top: 12px; font-size: 16px; line-height: 22px; }
.cost__year--start { left: 0; }
.cost__year--end { right: 0; }

@media (max-width: 1099px) {
  .cost { padding: 64px 40px; }
  .cost__inner { gap: 40px; }
  .cost__stat { font-size: 80px; line-height: 74px; }
  .cost__headline { font-size: 32px; line-height: 36px; }
  .cost__chart { height: 280px; margin: 0 72px 36px; }
}
@media (max-width: 767px) {
  .cost { padding: 56px 20px; }
  .cost__inner { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .cost__chart { height: 260px; }
}
</style>
