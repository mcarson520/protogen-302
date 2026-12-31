<script setup lang="ts">
import PhonePost from './PhonePost.vue'

defineProps<{ photo: string }>()
</script>

<template>
  <section id="viral" class="viral">
    <div class="viral__inner">
      <PhonePost :photo="photo" />

      <div class="viral__story">
        <p class="viral__stat">+180%</p>
        <h2 class="viral__headline">A viral video can triple a weekend. Two weeks later it’s gone.</h2>

        <svg class="viral__graph" viewBox="0 0 140 180" preserveAspectRatio="none" role="img" aria-label="Sales lift after the Ube Nube video. It peaks at 180 percent on day 3 and is back to normal by day 13.">
          <!-- one step across = one day, height = % lift: 0,60,140,180,174,160,142,118,92,66,40,18,6,0,0 -->
          <polygon points="0,180 10,120 20,40 30,0 40,6 50,20 60,38 70,62 80,88 90,114 100,140 110,162 120,174 130,180 140,180" />
        </svg>
        <div class="viral__days"><span>Video posted</span><span>Day 7</span><span>Day 14</span></div>

        <p class="viral__return"><strong>9%</strong><span>of the new customers it brought in came back</span></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Desktop: 1100px and wider. Whole section is 688px tall. */
.viral { width: 100%; box-sizing: border-box; padding: 64px 80px; background: #22371f; color: #fff; font-family: 'DM Sans', sans-serif; }
.viral__inner { display: flex; align-items: center; gap: 96px; max-width: 1120px; margin: 0 auto; }
.viral__story { flex: 1; min-width: 0; }
.viral__stat { margin: 0 0 16px; font-family: Fraunces, Georgia, serif; font-size: 96px; line-height: 88px; font-weight: 700; letter-spacing: 0; font-variation-settings: 'opsz' 40; color: #f5b5a8; }
.viral__headline { margin: 0 0 32px; text-wrap: balance; max-width: 600px; font-family: Fraunces, Georgia, serif; font-size: 38px; line-height: 44px; font-weight: 700; letter-spacing: -0.015em; color: #fff; }
.viral__graph { display: block; width: 100%; height: 170px; border-bottom: 1px solid #6b7e66; fill: #f5b5a8; }
.viral__days { display: flex; justify-content: space-between; margin-top: 10px; font-size: 15px; line-height: 20px; }
.viral__return { display: flex; align-items: center; gap: 16px; margin: 28px 0 0; font-size: 18px; line-height: 26px; }
.viral__return strong { font-family: Fraunces, Georgia, serif; font-size: 56px; line-height: 56px; font-weight: 700; letter-spacing: 0; font-variation-settings: 'opsz' 40; color: #f5b5a8; }

/* Tablet: 768 to 1099px */
@media (max-width: 1099px) {
  .viral { padding: 64px 40px; }
  .viral__inner { gap: 48px; }
  .viral__stat { font-size: 80px; line-height: 74px; }
  .viral__headline { font-size: 30px; line-height: 35px; }
}

/* Phone: 767px and narrower */
@media (max-width: 767px) {
  .viral { padding: 56px 20px; }
  .viral__inner { flex-direction: column; gap: 40px; }
  .viral__story { flex: none; width: 100%; }
  .viral__graph { height: 140px; }
}
</style>
