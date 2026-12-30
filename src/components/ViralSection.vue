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
        <h2 class="viral__headline">A viral video can triple a weekend. Two weeks later it's gone.</h2>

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
/* Desktop: 1100px and wider */
.viral {
  width: 100%;
  box-sizing: border-box;
  padding: 104px 80px;
  background: #22371f;
  color: #fff;
}
.viral__inner {
  display: flex;
  align-items: center;
  gap: 112px;
  max-width: 1280px;
  margin: 0 auto;
}
.viral__story { flex: 1; min-width: 0; font-family: 'DM Sans', sans-serif; }

.viral__stat {
  margin: 0 0 28px;
  font-family: Fraunces, Georgia, serif;
  font-size: 162px;
  line-height: 146px;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: #f5b5a8;
}
.viral__headline {
  margin: 0 0 48px;
  max-width: 480px;
  font-family: Fraunces, Georgia, serif;
  font-size: 46px;
  line-height: 50px;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: #fff;
}
.viral__graph {
  display: block;
  width: 100%;
  height: 230px;
  border-bottom: 1px solid #6b7e66;
  fill: #f5b5a8;
}
.viral__days {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  font-size: 15px;
  line-height: 20px;
}
.viral__return {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 40px 0 0;
  font-size: 18px;
  line-height: 26px;
}
.viral__return strong {
  font-family: Fraunces, Georgia, serif;
  font-size: 72px;
  line-height: 72px;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: #f5b5a8;
}
.viral__return span { max-width: 230px; }

/* Tablet: 768 to 1099px */
@media (max-width: 1099px) {
  .viral { padding: 72px 40px; }
  .viral__inner { gap: 48px; }
  .viral__stat { margin-bottom: 20px; font-size: 101px; line-height: 91px; }
  .viral__headline { margin-bottom: 32px; font-size: 32px; line-height: 36px; }
  .viral__graph { height: 160px; }
  .viral__return { margin-top: 28px; gap: 16px; }
  .viral__return strong { font-size: 56px; line-height: 56px; }
}

/* Phone: 767px and narrower */
@media (max-width: 767px) {
  .viral { padding: 56px 20px; }
  .viral__inner { flex-direction: column; gap: 48px; }
  .viral__story { flex: none; width: 100%; }
  .viral__stat { margin-bottom: 20px; font-size: 86px; line-height: 77px; }
  .viral__headline { margin-bottom: 36px; font-size: 30px; line-height: 34px; }
  .viral__graph { height: 150px; }
  .viral__return { margin-top: 32px; }
}
</style>
