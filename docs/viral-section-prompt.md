# Viral video section: VS Code prompt (Dec 30, v2)

1. Put this file and `spacing-guide.png` in your project's `docs` folder.
2. In the AI chat (Agent mode), attach `spacing-guide.png` and paste the prompt.

The phone is built in code, so it stays sharp and resizes. `phone-mockup.png` is a picture of the same phone with a transparent background. Use it as a visual reference, in slides, or as a backup.

## Paste this

```
Read docs/viral-section-prompt.md and rebuild ONLY the viral video section on the Story page. The attached picture shows the exact spacing at 1440px wide.

1. Find the current viral video section (it may have id "viral"). Tell me which file it's in before you edit.
2. Create PhonePost.vue and ViralSection.vue next to our other story components, using the code in that file exactly as written. Don't change any size, margin, padding, gap or color, and don't swap in Vuetify components, v-row, v-col or utility classes.
3. Replace the old section with <ViralSection>. Pass "photo" the web address of our Ube Nube photo: use the "ube-nube" entry in src/data/photos.ts if we have it, otherwise public/images/matcha_ube.jpeg.
4. The green must reach both edges of the browser window. If a parent container adds padding or a max width, move the section outside it. Don't use negative margins, and don't wrap it in ColorBlock, because that would add its padding twice.
5. If the old graph had a clickable marker or detail card, keep it working on the new graph.
6. Don't change any other section, shared component, global style or data. If a global style overrides something here, fix it inside these two files.

Then measure the result in the browser at 1440, 768 and 390px wide, compare it with the spacing tables in the file, and show me a table of expected and actual values. Fix anything off by more than 1px. Then stop. Don't commit until I say so.

Commit message for later: "Redesign viral video section with phone mockup"
```

## Spacing (all in px)

### Section

| | Desktop (1100 and up) | Tablet (768 to 1099) | Phone (767 and down) |
|---|---|---|---|
| Space above and below the content | 104 | 72 | 56 |
| Space left and right | 80 | 40 | 20 |
| Content max width | 1280, centered | full | full |
| Layout | phone left, story right, centered vertically | same | phone on top, centered |
| Gap between phone and story | 112 | 48 | 48 (vertical) |
| Phone size | 350 x 716 | 280 x 572 | 264 x 540 |

### Story column, top to bottom

| | Desktop | Tablet | Phone |
|---|---|---|---|
| "+180%" size / line height | 180 / 162 | 112 / 101 | 96 / 86 |
| **Space** | **28** | **20** | **20** |
| Headline size / line height | 46 / 50 | 32 / 36 | 30 / 34 |
| **Space** | **48** | **32** | **36** |
| Graph height (fills the column width) | 230 | 160 | 150 |
| **Space** | **12** | **12** | **12** |
| Day labels size / line height | 15 / 20 | 15 / 20 | 15 / 20 |
| **Space** | **40** | **28** | **32** |
| "9%" size / line height | 72 / 72 | 56 / 56 | 56 / 56 |
| Gap between "9%" and its text | 20 | 16 | 16 |

### Inside the phone (same at every size unless noted)

| | |
|---|---|
| Frame | 2 border, 10 padding, corners 54 / 46 / 42 |
| Screen corners | 42 / 34 / 30 |
| Top pill | 84 x 24, 12 from the top, centered |
| Photo | full width, top 88% of the screen |
| Heart, comment, share | 42 circles, 12 apart, 12 from the right, 128 from the bottom |
| Caption padding | 52 top, 18 sides, 26 bottom |
| Handle to caption / caption to views / views to progress line | 4 / 10 / 14 |

## Code

### PhonePost.vue

```vue
<script setup lang="ts">
defineProps<{ photo: string }>()
</script>

<template>
  <div class="phone" role="img" aria-label="A phone playing a short video of the Ube Nube, an iced drink with purple ube, green matcha and white foam">
    <div class="phone__screen" aria-hidden="true">
      <img class="phone__photo" :src="photo" alt="" />
      <span class="phone__notch"></span>

      <div class="phone__actions">
        <span class="phone__action">
          <svg viewBox="0 0 24 24"><path class="is-liked" d="M12 20.5S3.5 15.3 3.5 9.2A4.7 4.7 0 0 1 12 6.5a4.7 4.7 0 0 1 8.5 2.7c0 6.1-8.5 11.3-8.5 11.3z" /></svg>
        </span>
        <span class="phone__action">
          <svg viewBox="0 0 24 24"><path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L3.5 20.5l1.9-5.2a8 8 0 1 1 15.1-3.8z" /></svg>
        </span>
        <span class="phone__action">
          <svg viewBox="0 0 24 24"><path d="M14 5l7 6.5-7 6.5v-4C8 14 5 16 3 19c.5-6 4.5-9.5 11-10z" /></svg>
        </span>
      </div>

      <div class="phone__caption">
        <span class="phone__handle">@matchita</span>
        <span class="phone__text">Meet the Ube Nube</span>
        <span class="phone__views">
          <svg viewBox="0 0 12 14"><path d="M1 1l10 6-10 6z" /></svg>
          2.1M views
        </span>
        <span class="phone__progress"><span></span></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.phone, .phone * { box-sizing: border-box; }

/* Frame */
.phone {
  width: 350px;
  height: 716px;
  flex: none;
  padding: 10px;
  background: #0e170c;
  border: 2px solid #75806b;
  border-radius: 54px;
  font-family: 'DM Sans', sans-serif;
}

/* Screen */
.phone__screen {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 42px;
  background: #0e170c;
  color: #fff;
}
.phone__photo {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 88%;
  max-width: none;
  object-fit: cover;
  object-position: 50% 50%;
}
.phone__notch {
  position: absolute;
  top: 12px;
  left: 50%;
  width: 84px;
  height: 24px;
  margin-left: -42px;
  border-radius: 12px;
  background: #0e170c;
}

/* Heart, comment, share */
.phone__actions {
  position: absolute;
  right: 12px;
  bottom: 128px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.phone__action {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(14, 23, 12, 0.78);
}
.phone__action svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: #fff;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.phone__action .is-liked { fill: #f5b5a8; stroke: #f5b5a8; }

/* Caption */
.phone__caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 52px 18px 26px;
  background: linear-gradient(0deg, #0e170c 0, #0e170c 52%, rgba(14, 23, 12, 0.8) 72%, rgba(14, 23, 12, 0) 100%);
}
.phone__handle { display: block; font-size: 16px; line-height: 22px; font-weight: 700; }
.phone__text { display: block; margin-top: 4px; font-size: 15px; line-height: 21px; }
.phone__views {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 10px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
}
.phone__views svg { width: 11px; height: 13px; fill: #fff; }
.phone__progress { display: block; height: 3px; margin-top: 14px; border-radius: 3px; background: #75806b; }
.phone__progress span { display: block; width: 38%; height: 3px; border-radius: 3px; background: #fff; }

/* Tablet */
@media (max-width: 1099px) {
  .phone { width: 280px; height: 572px; border-radius: 46px; }
  .phone__screen { border-radius: 34px; }
}
/* Phone */
@media (max-width: 767px) {
  .phone { width: 264px; height: 540px; border-radius: 42px; }
  .phone__screen { border-radius: 30px; }
}
</style>
```

### ViralSection.vue

```vue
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
  font-size: 180px;
  line-height: 162px;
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
  .viral__stat { margin-bottom: 20px; font-size: 112px; line-height: 101px; }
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
  .viral__stat { margin-bottom: 20px; font-size: 96px; line-height: 86px; }
  .viral__headline { margin-bottom: 36px; font-size: 30px; line-height: 34px; }
  .viral__graph { height: 150px; }
  .viral__return { margin-top: 32px; }
}
</style>
```
