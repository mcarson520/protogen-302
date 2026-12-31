<script setup lang="ts">
import { computed, ref } from 'vue'

defineProps<{ photo: string }>()

// Invented data: percent of new customers still buying after 3, 6 and 12 months.
const regular = [72, 58, 46]
const viral = [35, 18, 11]
const area = (v: number[]) => `0,100 0,0 30,${100 - v[0]} 60,${100 - v[1]} 120,${100 - v[2]} 120,100`
const edge = (v: number[]) => `0,0 30,${100 - v[0]} 60,${100 - v[1]} 120,${100 - v[2]}`

type View = 'both' | 'regular' | 'viral'
const view = ref<View>('both')
const pickView = (id: View) => { view.value = id }

const chips = computed(() =>
  ([['both', 'Both'], ['regular', 'Regular week'], ['viral', 'Viral week']] as [View, string][])
    .map(([id, name]) => ({ id, name, on: view.value === id })))

const stats = computed(() => {
  if (view.value === 'both') {
    return [
      { value: '46%', color: '#22371f', label: 'of people who first came in a regular week still buy a year later' },
      { value: '11%', color: '#8f2a1c', label: 'of people who first came in a viral week do' },
    ]
  }
  const values = view.value === 'regular' ? regular : viral
  const color = view.value === 'regular' ? '#22371f' : '#8f2a1c'
  return ['still buy after 3 months', 'still buy after 6 months', 'still buy after 1 year']
    .map((label, i) => ({ value: `${values[i]}%`, color, label }))
})
const showRegular = computed(() => view.value !== 'viral')
const showViral = computed(() => view.value !== 'regular')
const regularArea = area(regular)
const viralArea = area(viral)
const viralEdge = edge(viral)
</script>

<template>
  <section id="phase" class="phase">
    <div class="phase__content">
      <h2 class="phase__headline">The hype faded. Our regulars didn’t.</h2>

      <div class="phase__chips" role="group" aria-label="Choose which customers to show">
        <template v-for="c in chips" :key="c.id">
          <button type="button" class="chip" :aria-pressed="c.on" @click="pickView(c.id)">{{ c.name }}</button>
        </template>
      </div>

      <div class="phase__stats" aria-live="polite">
        <template v-for="s in stats" :key="s.label">
          <div class="phase__stat">
            <strong :style="{ color: s.color }">{{ s.value }}</strong>
            <span>{{ s.label }}</span>
          </div>
        </template>
      </div>

      <p class="phase__title">New customers who are still buying</p>
      <div class="phase__chart">
        <svg class="phase__graph" viewBox="0 0 120 100" preserveAspectRatio="none" role="img" aria-label="Everyone buys on their first visit. After a year, 46 percent of regular week customers still buy, and 11 percent of viral week customers do.">
          <template v-if="showRegular"><polygon class="is-regular" :points="regularArea" /></template>
          <template v-if="showViral"><polygon class="is-viral" :points="viralArea" /><polyline class="is-edge" :points="viralEdge" /></template>
        </svg>
        <template v-if="showRegular"><span class="phase__name phase__name--regular">Regular week</span></template>
        <template v-if="showViral"><span class="phase__name phase__name--viral">Viral week</span></template>
        <span class="phase__time phase__time--0">First visit</span>
        <span class="phase__time phase__time--3">3 months</span>
        <span class="phase__time phase__time--6">6 months</span>
        <span class="phase__time phase__time--12">1 year</span>
      </div>
    </div>
    <img class="phase__photo" :src="photo" alt="Matcha being whisked in a wide ceramic bowl" />
  </section>
</template>

<style scoped>
.phase { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); width: 100%; background: #b9cf9a; color: #22371f; font-family: 'DM Sans', sans-serif; }
.phase__content { box-sizing: border-box; padding: 56px 64px 56px max(80px, calc((100vw - 1280px) / 2)); }
.phase__photo { display: block; width: 100%; height: 100%; min-height: 0; object-fit: cover; object-position: 50% 50%; contain: size; }
.phase__headline { margin: 0 0 24px; text-wrap: balance; max-width: 560px; font-family: Fraunces, Georgia, serif; font-size: 48px; line-height: 52px; font-weight: 700; letter-spacing: -0.015em; color: #22371f; }

/* Same chips as the first chart */
.phase__chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 28px; }
.chip { min-height: 44px; margin: 0; padding: 0 18px; border: 1px solid #22371f; border-radius: 999px; background: #fff; color: #2f4a2a; font: 500 15px/20px 'DM Sans', sans-serif; cursor: pointer; }
.chip[aria-pressed='true'] { border-color: #2f4a2a; background: #2f4a2a; color: #fff; }

.phase__stats { display: flex; gap: 24px; min-height: 150px; }
.phase__stat { flex: 1 1 0; min-width: 0; }
.phase__stat strong { display: block; font-family: Fraunces, Georgia, serif; font-size: 92px; line-height: 92px; font-weight: 700; letter-spacing: 0; font-variation-settings: 'opsz' 40; font-variant-numeric: lining-nums; }
.phase__stat span { display: block; max-width: 250px; margin-top: 8px; font-size: 16px; line-height: 23px; }

.phase__title { margin: 20px 0 12px; font-size: 16px; line-height: 22px; font-weight: 600; }
.phase__chart { position: relative; height: 172px; margin: 0 112px 32px 0; }
.phase__graph { display: block; width: 100%; height: 100%; }
.is-regular { fill: #2f4a2a; }
.is-viral { fill: #f5b5a8; }
.is-edge { fill: none; stroke: #22371f; stroke-width: 3; vector-effect: non-scaling-stroke; }
.phase__name { position: absolute; left: 100%; margin-left: 12px; font-size: 15px; line-height: 20px; font-weight: 600; white-space: nowrap; transform: translateY(-50%); }
.phase__name--regular { top: 54%; }
.phase__name--viral { top: 89%; }
.phase__time { position: absolute; top: 100%; margin-top: 10px; font-size: 15px; line-height: 20px; white-space: nowrap; transform: translateX(-50%); }
.phase__time--0 { left: 0; transform: none; }
.phase__time--3 { left: 25%; }
.phase__time--6 { left: 50%; }
.phase__time--12 { left: 100%; transform: translateX(-100%); }

@media (max-width: 1099px) {
  .phase { grid-template-columns: minmax(0, 1fr); }
  .phase__content { padding: 64px 40px; }
  .phase__photo { height: 360px; contain: none; }
}
@media (max-width: 767px) {
  .phase__content { padding: 56px 20px; }
  .phase__headline { font-size: 36px; line-height: 40px; }
  .phase__stats { gap: 12px; min-height: 160px; }
  .phase__stat strong { font-size: 48px; line-height: 52px; }
  .phase__stat span { font-size: 15px; line-height: 21px; }
  .phase__chart { margin-right: 98px; }
  .phase__name { margin-left: 8px; font-size: 14px; }
  .phase__time { font-size: 13px; }
  .phase__time--3 { display: none; }
  .phase__photo { height: 280px; }
}
</style>
