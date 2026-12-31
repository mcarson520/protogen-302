<script setup lang="ts">
import { computed, ref } from 'vue'

// Invented data: where loyalty members live. Shares add up to 100%.
// x and y are each neighborhood's real position on the map, in percent from the left and the top.
const places = [
  { name: 'Aventura', share: 5, x: 81.7, y: 4.8, kind: 'none', side: 'left' },
  { name: 'North Beach', share: 5, x: 86.6, y: 35.5, kind: 'none', side: 'top' },
  { name: 'Little River', share: 18, x: 64.6, y: 38.7, kind: 'shop', side: 'left' },
  { name: 'Doral', share: 4, x: 10.5, y: 47.4, kind: 'none', side: 'right' },
  { name: 'Wynwood', share: 10, x: 61.9, y: 53.4, kind: 'shop', side: 'left' },
  { name: 'Miami Beach', share: 6, x: 82.4, y: 56.8, kind: 'shop', side: 'bottom' },
  { name: 'Coral Gables', share: 16, x: 39.2, y: 71.2, kind: 'shop', side: 'left' },
  { name: 'Brickell', share: 13, x: 63.6, y: 66.2, kind: 'shop', side: 'left' },
  { name: 'South Miami', share: 8, x: 31.0, y: 82.8, kind: 'regulars', side: 'left' },
  { name: 'Coconut Grove', share: 11, x: 48.4, y: 76.2, kind: 'regulars', side: 'right' },
  { name: 'Kendall', share: 4, x: 9.9, y: 94.4, kind: 'none', side: 'right' },
].map((p) => ({
  ...p,
  left: `${p.x}%`,
  top: `${p.y}%`,
  percent: `${p.share}%`,
  // The circle's AREA matches the share. Width is a percent of the map, so it scales with it.
  size: `${(Math.sqrt(p.share / 18) * 11.5).toFixed(1)}%`,
}))

// Invented scores out of 10: regulars, social buzz, low rent, low competition.
// Only places without a shop can win.
const scores: Record<string, number[]> = {
  'Coconut Grove': [10, 5, 4, 7],
  Kendall: [4, 3, 9, 8],
  Doral: [3, 10, 6, 5],
  'North Beach': [4, 4, 6, 5],
  Aventura: [5, 6, 3, 3],
}
const labels = ['Regulars', 'Social buzz', 'Low rent', 'Low competition']
const start = [40, 20, 20, 20]
const weights = ref([...start])
const setWeight = (i: number, event: Event) => { weights.value[i] = Number((event.target as HTMLInputElement).value) }
const reset = () => { weights.value = [...start] }

const sliders = computed(() => labels.map((name, i) => ({ i, name, value: weights.value[i] })))
const ranking = computed(() => {
  const total = weights.value.reduce((sum, w) => sum + w, 0)
  if (!total) return []
  return Object.entries(scores)
    .map(([name, s]) => ({ name, score: s.reduce((sum, v, i) => sum + v * weights.value[i], 0) / total }))
    .sort((a, b) => b.score - a.score)
    .map((r, i) => ({ name: r.name, label: `${i + 1}. ${r.name}`, first: i === 0, text: r.score.toFixed(1), width: `${r.score * 10}%` }))
})
const note = computed(() => {
  const first = ranking.value[0]?.name
  if (!first) return 'Move a slider to rank the neighborhoods.'
  if (first === 'Coconut Grove') return 'Coconut Grove leads because the regulars are already there.'
  if (first === 'Doral') return 'Doral wins on buzz, but buzz-led shops have the lowest repeat rate.'
  return `${first} comes out on top with these weights.`
})
</script>

<template>
  <section id="where" class="where">
    <div class="where__inner">
      <div class="where__left">
        <div class="where__intro">
          <p class="where__stat">1 in 5</p>
          <p class="where__text">loyalty members live in Coconut Grove or South Miami. Neither has a shop yet.</p>
          <div class="where__key">
            <p><b>Where loyalty members live</b><br />Bigger circle, more members</p>
            <span><i class="is-shop"></i>Has a shop</span>
            <span><i class="is-regulars"></i>Regulars, no shop</span>
            <span><i></i>No shop</span>
          </div>
        </div>
        <div class="map">
          <!-- Simplified Miami coastline -->
          <svg class="map__land" viewBox="0 0 462 540" preserveAspectRatio="none" aria-hidden="true">
            <path d="M390,-216Q390,-111 388,-59Q387,-7 385,31Q383,69 384,84Q386,98 384,108Q383,119 377,127Q370,134 362,144Q354,153 348,157Q341,161 337,170Q333,179 330,191Q327,202 322,213Q318,223 316,231Q315,239 316,244Q317,249 313,256Q310,263 309,269Q307,276 307,291Q307,307 308,320Q309,333 307,344Q305,354 302,362Q299,370 290,375Q281,380 275,387Q268,393 262,398Q255,404 249,408Q242,411 239,416Q237,421 230,423Q224,425 220,430Q216,435 217,447Q217,459 214,469Q211,479 204,485Q198,490 194,499Q190,508 186,524Q182,540 177,554Q171,568 164,573Q156,578 147,579Q137,581 134,590Q130,600 126,606Q122,613 121,627Q120,641 125,657Q130,673 127,725L124,777L-10,777L-10,-216ZM397,-163Q397,-216 407,-216Q417,-216 417,-163Q416,-111 415,-72Q413,-33 411,20Q408,72 408,116Q408,161 409,195Q410,229 408,252Q407,276 402,291Q397,307 394,329Q391,351 385,358Q379,365 375,357Q370,349 368,341Q366,333 365,315Q365,296 364,286Q364,276 367,263Q370,249 368,231Q366,213 367,205Q367,197 371,187Q374,176 373,166Q371,155 374,145Q378,134 386,127Q394,119 396,108Q397,98 394,84Q391,69 392,31Q394,-7 396,-59Q397,-111 397,-163ZM343,374Q346,367 354,364Q362,362 368,370Q374,377 372,384Q370,391 362,397Q354,404 346,404Q339,404 335,397Q331,391 335,385Q339,380 343,374ZM349,416Q349,410 356,411Q364,411 366,418Q367,425 363,436Q360,448 356,459Q353,469 355,485Q357,500 354,510Q350,520 344,511Q339,503 329,492Q319,482 321,473Q323,464 328,459Q333,453 328,448Q322,443 330,439Q339,435 344,428Q349,422 349,416Z" />
          </svg>
          <span class="map__water" aria-hidden="true">Biscayne<br />Bay</span>
          <template v-for="p in places" :key="p.name">
            <span class="map__circle" :data-kind="p.kind" :style="{ left: p.left, top: p.top, width: p.size }"></span>
            <span class="map__label" :data-kind="p.kind" :data-side="p.side" :style="{ left: p.left, top: p.top }">{{ p.name }}<br />{{ p.percent }}</span>
          </template>
        </div>
      </div>

      <div class="weigh">
        <div class="weigh__top">
          <h3 class="weigh__headline">Weigh it yourself</h3>
          <button type="button" class="weigh__reset" @click="reset">Reset</button>
        </div>
        <p class="weigh__text">Decide what matters most and the ranking updates.</p>
        <div class="weigh__sliders">
          <template v-for="s in sliders" :key="s.i">
            <label class="slider">
              <span>{{ s.name }}</span>
              <input type="range" min="0" max="100" :value="s.value" @input="setWeight(s.i, $event)" />
              <span class="slider__value">{{ s.value }}</span>
            </label>
          </template>
        </div>
        <div class="weigh__ranking" aria-live="polite">
          <template v-for="r in ranking" :key="r.name">
            <div class="rank" :data-first="r.first">
              <span>{{ r.label }}</span>
              <span class="rank__track"><span class="rank__bar" :style="{ width: r.width }"></span></span>
              <span class="rank__score">{{ r.text }}</span>
            </div>
          </template>
        </div>
        <p class="weigh__note">{{ note }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.where { width: 100%; box-sizing: border-box; padding: 64px 80px; background: #faf6ec; color: #2f4a2a; font-family: 'DM Sans', sans-serif; }
.where__inner { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 56px; align-items: center; max-width: 1280px; margin: 0 auto; }
.where__left { display: grid; grid-template-columns: 216px minmax(0, 1fr); gap: 28px; align-items: center; }
.where__stat { margin: 0; font-family: Fraunces, Georgia, serif; font-size: 80px; line-height: 80px; font-weight: 700; letter-spacing: 0; font-variation-settings: 'opsz' 40; white-space: nowrap; color: #b23a2a; }
.where__text { text-wrap: pretty; margin: 16px 0 0; font-size: 18px; line-height: 27px; }
.where__key { display: grid; gap: 10px; margin-top: 32px; font-size: 15px; line-height: 21px; }
.where__key p { margin: 0 0 4px; }
.where__key span { display: flex; align-items: center; gap: 10px; }
.where__key i { box-sizing: border-box; width: 14px; height: 14px; border: 2px solid #6b6a58; border-radius: 50%; background: #fff; }
.where__key .is-shop { border: 0; background: #2f4a2a; }
.where__key .is-regulars { border: 0; background: #b23a2a; }

.map { position: relative; aspect-ratio: 462 / 540; overflow: hidden; background: #cfe1e0; }
.map__land { position: absolute; inset: 0; width: 100%; height: 100%; fill: #fffdf8; }
.map__water { position: absolute; left: 63%; top: 82%; font-size: 14px; line-height: 18px; font-style: italic; color: #3d5f66; }
.map__circle { position: absolute; box-sizing: border-box; aspect-ratio: 1; border: 2px solid #6b6a58; border-radius: 50%; background: #fff; transform: translate(-50%, -50%); }
.map__circle[data-kind='shop'] { border: 0; background: #2f4a2a; }
.map__circle[data-kind='regulars'] { border: 0; background: #b23a2a; }
.map__label { position: absolute; font-size: 14px; line-height: 17px; font-weight: 500; white-space: nowrap; color: #22371f; }
.map__label[data-kind='regulars'] { font-weight: 700; }
.map__label[data-side='left'] { text-align: right; transform: translate(calc(-100% - 26px), -50%); }
.map__label[data-side='right'] { transform: translate(28px, -50%); }
.map__label[data-side='top'] { text-align: center; transform: translate(-50%, calc(-100% - 16px)); }
.map__label[data-side='bottom'] { text-align: center; transform: translate(-50%, 18px); }
.map__label[data-side='left'][data-kind='regulars'] { transform: translate(calc(-100% - 20px), -50%); }
.map__label[data-side='left'][data-kind='none'] { transform: translate(calc(-100% - 20px), -50%); }
.map__label[data-side='right'][data-kind='none'] { transform: translate(20px, -50%); }

.weigh { box-sizing: border-box; padding: 32px 36px; background: #e4edd3; }
.weigh__top { display: flex; align-items: center; justify-content: space-between; }
.weigh__headline { margin: 0; font-family: Fraunces, Georgia, serif; font-size: 32px; line-height: 38px; font-weight: 700; color: #2f4a2a; }
.weigh__reset { min-width: 44px; min-height: 44px; margin: 0; padding: 0; border: 0; background: none; color: #2f4a2a; font: 600 16px/22px 'DM Sans', sans-serif; text-decoration: underline; cursor: pointer; }
.weigh__text { margin: 2px 0 14px; font-size: 16px; line-height: 23px; color: #4a5a45; }
.slider { display: grid; grid-template-columns: 130px minmax(0, 1fr) 32px; gap: 16px; align-items: center; min-height: 44px; font-size: 16px; line-height: 22px; }
.slider input { width: 100%; height: 32px; margin: 0; accent-color: #2f4a2a; cursor: pointer; }
.slider__value, .rank__score { text-align: right; font-variant-numeric: tabular-nums; }
.weigh__ranking { display: grid; gap: 10px; min-height: 160px; margin-top: 18px; }
.rank { display: grid; grid-template-columns: 146px minmax(0, 1fr) 32px; gap: 0; align-items: center; font-size: 16px; line-height: 24px; }
.rank__bar { display: block; height: 18px; background: #517545; }
.rank[data-first='true'] { font-weight: 700; }
.rank[data-first='true'] .rank__bar { background: #b23a2a; }
.weigh__note { margin: 16px 0 0; font-size: 16px; line-height: 23px; color: #4a5a45; }

@media (max-width: 1199px) {
  .where { padding: 64px 40px; }
  .where__inner { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .where__left { grid-template-columns: 240px minmax(0, 520px); gap: 48px; }
}
@media (max-width: 767px) {
  .where { padding: 56px 20px; }
  .where__left { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .where__key { margin-top: 24px; }
  .map__label { font-size: 13px; line-height: 16px; }
  .map__label[data-side='left'] { transform: translate(calc(-100% - 24px), -50%); }
  .map__label[data-side='right'] { transform: translate(23px, -50%); }
  .weigh { padding: 24px 20px; }
  .weigh__headline { font-size: 26px; line-height: 32px; }
  .slider { grid-template-columns: 124px minmax(0, 1fr) 30px; gap: 8px; }
  .rank { grid-template-columns: 148px minmax(0, 1fr) 30px; }
}
</style>
