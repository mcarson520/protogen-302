<script setup lang="ts">
import { computed, ref } from 'vue'

defineProps<{ photo: string }>()

// Invented data. Each number is sales compared with an average month, in percent.
const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const iced = [-16, -18, -10, -2, 6, 15, 17, 18, 13, 3, -8, -18]
const pastry = [8, 9, 10, 6, 0, -12, -14, -15, -13, -2, 8, 15]
const standouts = ['Redland Strawberry', 'Redland Strawberry', 'Key Cloud', 'Key Cloud', 'Mango Season', 'Mango Season', 'Mango Season', 'Bayfront Tonic', 'Guayaba', 'Guayaba', 'Morning Tide', 'Morning Tide']

// The chart runs from +20% (top) to -20% (bottom).
const top = (value: number) => `${50 - value * 2.5}%`
const signed = (value: number) => (value === 0 ? 'Average' : `${value > 0 ? '+' : '−'}${Math.abs(value)}%`)

// A smooth line that passes through every month and never overshoots it.
function curve(values: number[]) {
  const y = values.map((v) => 200 - v * 10)
  const step = y.slice(1).map((v, i) => v - y[i])
  const slope = y.map((_, i) => {
    const a = step[i - 1] ?? step[i]
    const b = step[i] ?? step[i - 1]
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b)
  })
  return y.map((v, i) => (i === 0
    ? `M50,${v}`
    : `C${i * 100 - 17},${(y[i - 1] + slope[i - 1] / 3).toFixed(1)} ${i * 100 + 17},${(v - slope[i] / 3).toFixed(1)} ${i * 100 + 50},${v}`)).join('')
}

// Tourist season is November to April. Heat season is May to October.
const seasonOf = (i: number) => (i >= 4 && i <= 9 ? 'Heat season' : 'Tourist season')
function tipFor(i: number) {
  if (i === 3) return 'Get iced drinks ready. The heat is coming.'
  if (i === 9) return 'Start baking more. The visitors are coming.'
  return i >= 4 && i <= 9 ? 'Lead with iced drinks and bake smaller batches.' : 'Fill the pastry case. Visitors buy boxes to share.'
}

const selected = ref(6)
const pickMonth = (i: number) => { selected.value = i }

const months = names.map((name, i) => ({
  i,
  short: name.slice(0, 3),
  letter: name[0],
  label: `${name}: iced drinks ${signed(iced[i])}, pastry ${signed(pastry[i])} compared with an average month`,
}))
const columns = computed(() => months.map((m) => ({ ...m, on: m.i === selected.value })))
const now = computed(() => {
  const i = selected.value
  return {
    month: names[i], season: seasonOf(i), tip: tipFor(i), standout: standouts[i],
    iced: signed(iced[i]), pastry: signed(pastry[i]),
    x: `${((i + 0.5) / 12) * 100}%`, icedTop: top(iced[i]), pastryTop: top(pastry[i]),
  }
})
const icedLine = curve(iced)
const pastryLine = curve(pastry)
</script>

<template>
  <section id="seasons" class="seasons">
    <div class="seasons__inner">
      <div class="seasons__intro">
        <div>
          <h2 class="seasons__headline">Miami has two seasons: tourist and heat.</h2>
          <p class="seasons__text">When the heat arrives, iced drinks climb and the pastry case slows down. The menu should follow the calendar, not the algorithm.</p>
        </div>
        <img class="seasons__photo" :src="photo" alt="Three matcha drinks in a row: one hot, one iced with mango, one iced with strawberry" />
      </div>

      <div class="seasons__panel">
        <div class="seasons__main">
          <p class="seasons__title"><b>Sales compared with an average month.</b> Hover or tap a month.</p>
          <div class="seasons__plot">
            <div class="seasons__bands" aria-hidden="true">
              <span class="band band--tourist">Tourist season</span>
              <span class="band band--heat">Heat season</span>
              <span class="band band--tourist band--end">Tourist season</span>
            </div>
            <div class="seasons__months">
              <template v-for="m in columns" :key="m.i">
                <button type="button" class="month" :aria-pressed="m.on" :aria-label="m.label" @click="pickMonth(m.i)" @mouseenter="pickMonth(m.i)" @focus="pickMonth(m.i)">
                  <span class="month__name month__name--long">{{ m.short }}</span>
                  <span class="month__name month__name--short">{{ m.letter }}</span>
                </button>
              </template>
            </div>
            <div class="seasons__area">
              <svg class="seasons__lines" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
                <path class="is-average" d="M0,200H1200" />
                <path class="is-pastry" :d="pastryLine" />
                <path class="is-iced" :d="icedLine" />
              </svg>
              <span class="seasons__dot seasons__dot--pastry" :style="{ left: now.x, top: now.pastryTop }"></span>
              <span class="seasons__dot seasons__dot--iced" :style="{ left: now.x, top: now.icedTop }"></span>
              <span class="seasons__tick seasons__tick--top">+20%</span>
              <span class="seasons__tick seasons__tick--mid">Average</span>
              <span class="seasons__tick seasons__tick--low">−20%</span>
              <span class="seasons__end seasons__end--pastry">Pastry</span>
              <span class="seasons__end seasons__end--iced">Iced drinks</span>
            </div>
          </div>
        </div>

        <div class="seasons__readout" aria-live="polite">
          <p class="seasons__month">{{ now.month }}</p>
          <p class="seasons__season">{{ now.season }}</p>
          <dl class="seasons__numbers">
            <div class="is-iced"><dt>Iced drinks</dt><dd>{{ now.iced }}</dd></div>
            <div class="is-pastry"><dt>Pastry</dt><dd>{{ now.pastry }}</dd></div>
          </dl>
          <p class="seasons__note"><b>Standout:</b> {{ now.standout }}</p>
          <p class="seasons__note"><b>What to do:</b> {{ now.tip }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.seasons { width: 100%; box-sizing: border-box; padding: 80px; background: #faf6ec; color: #4a5a45; font-family: 'DM Sans', sans-serif; }
.seasons__inner { max-width: 1280px; margin: 0 auto; }
.seasons__intro { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; margin-bottom: 40px; }
.seasons__headline { margin: 0; text-wrap: balance; font-family: Fraunces, Georgia, serif; font-size: 52px; line-height: 56px; font-weight: 700; letter-spacing: -0.015em; color: #2f4a2a; }
.seasons__text { text-wrap: pretty; margin: 20px 0 0; max-width: 520px; font-size: 18px; line-height: 29px; }
.seasons__photo { display: block; width: 100%; height: 320px; object-fit: cover; object-position: 50% 62%; }

.seasons__panel { display: grid; grid-template-columns: minmax(0, 1fr) 250px; gap: 48px; align-items: center; padding: 36px 40px; border-radius: 8px; background: #fff; }
.seasons__title { margin: 0 0 20px; font-size: 16px; line-height: 22px; }
.seasons__title b { font-weight: 600; color: #2f4a2a; }

/* The tinted seasons fill the whole graph, with no gaps */
.seasons__plot { position: relative; height: 400px; margin: 0 92px 0 64px; }
.seasons__bands { position: absolute; z-index: 1; pointer-events: none; inset: 0 0 40px; display: grid; grid-template-columns: 4fr 6fr 2fr; }
.band { padding: 12px 0 0 14px; font-size: 15px; line-height: 20px; font-weight: 600; white-space: nowrap; color: #2f4a2a; }
.band--tourist { background: rgba(245, 181, 168, 0.28); }
.band--heat { background: rgba(248, 199, 101, 0.32); }

.seasons__area { position: absolute; z-index: 2; inset: 56px 0 56px; pointer-events: none; }
.seasons__lines { position: absolute; inset: 0; width: 100%; height: 100%; }
.seasons__lines path { fill: none; stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.seasons__lines .is-average { stroke: #75806b; stroke-width: 1; }
.seasons__lines .is-pastry { stroke: #b23a2a; }
.seasons__lines .is-iced { stroke: #517545; }
.seasons__tick { position: absolute; right: 100%; margin-right: 12px; font-size: 14px; line-height: 18px; white-space: nowrap; transform: translateY(-50%); }
.seasons__tick--top { top: 0; }
.seasons__tick--mid { top: 50%; }
.seasons__tick--low { top: 100%; }
.seasons__end { position: absolute; left: 100%; margin-left: 10px; font-size: 15px; line-height: 20px; font-weight: 600; white-space: nowrap; transform: translateY(-50%); }
.seasons__end--pastry { top: 12.5%; color: #b23a2a; }
.seasons__end--iced { top: 95%; color: #517545; }
.seasons__dot { position: absolute; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; border: 2.5px solid #fff; box-sizing: border-box; }
.seasons__dot--iced { background: #517545; }
.seasons__dot--pastry { background: #b23a2a; }

.seasons__months { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); }
.month { display: flex; align-items: flex-end; justify-content: center; min-width: 0; margin: 0; padding: 0 0 8px; border: 0; border-radius: 0; background: none; color: #4a5a45; font: 500 15px/20px 'DM Sans', sans-serif; cursor: pointer; }
.month[aria-pressed='true'] { background: linear-gradient(rgba(47, 74, 42, 0.1), rgba(47, 74, 42, 0.1)) top / 100% calc(100% - 40px) no-repeat; color: #22371f; font-weight: 700; }
.month__name--short { display: none; }

.seasons__month { margin: 0; font-family: Fraunces, Georgia, serif; font-size: 40px; line-height: 44px; font-weight: 700; letter-spacing: 0; font-variation-settings: 'opsz' 40; color: #2f4a2a; }
.seasons__season { margin: 4px 0 24px; font-size: 16px; line-height: 22px; }
.seasons__numbers { display: grid; gap: 14px; margin: 0 0 24px; }
.seasons__numbers div { min-width: 0; }
.seasons__numbers dt { font-size: 16px; line-height: 22px; }
.seasons__numbers dd { margin: 0; font-family: Fraunces, Georgia, serif; font-size: 40px; line-height: 44px; font-weight: 700; letter-spacing: 0; font-variation-settings: 'opsz' 40; }
.seasons__numbers .is-iced dd { color: #517545; }
.seasons__numbers .is-pastry dd { color: #b23a2a; }
.seasons__note { margin: 0 0 8px; font-size: 16px; line-height: 23px; }
.seasons__note b { font-weight: 600; color: #2f4a2a; }

@media (max-width: 1099px) {
  .seasons { padding: 64px 40px; }
  .seasons__intro { gap: 40px; }
  .seasons__headline { font-size: 40px; line-height: 44px; }
  .seasons__panel { grid-template-columns: minmax(0, 1fr); gap: 32px; padding: 32px; }
  .seasons__numbers { grid-template-columns: 160px 160px; }
}
@media (max-width: 767px) {
  .seasons { padding: 56px 20px; }
  .seasons__intro { grid-template-columns: minmax(0, 1fr); gap: 28px; margin-bottom: 20px; }
  .seasons__headline { font-size: 34px; line-height: 38px; }
  .seasons__photo { height: 220px; }
  .seasons__panel { gap: 24px; padding: 24px 16px; }
  .seasons__plot { height: 340px; margin: 0; }
  .band { padding-left: 8px; font-size: 14px; }
  .band--end { font-size: 0; }
  .seasons__tick, .seasons__end { display: none; }
  .seasons__readout { order: -1; min-height: 244px; }
  .seasons__numbers { grid-template-columns: 1fr 1fr; }
  .month__name--long { display: none; }
  .month__name--short { display: block; }
}
</style>
