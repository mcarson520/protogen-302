<script setup lang="ts">
defineProps<{ photo: string }>()

// Invented data: how much a post lifted sales, and how many new customers came back within 60 days.
const others = [
  { name: 'Key Cloud', lift: 40, back: 22 },
  { name: 'Redland Strawberry', lift: 62, back: 27 },
  { name: 'Matchita Cortadito', lift: 78, back: 19 },
  { name: 'Mango Season', lift: 95, back: 24 },
  { name: 'Bayfront Tonic', lift: 112, back: 16 },
  { name: 'Guayaba', lift: 130, back: 20 },
  { name: 'Pistacho Crema', lift: 148, back: 12 },
].map((post) => ({ ...post, x: `${post.lift / 2}%`, y: `${post.back * 2}%`, note: `+${post.lift}% sales, ${post.back}% came back` }))
</script>

<template>
  <section id="stick" class="posts">
    <div class="posts__inner">
      <div class="posts__left">
        <p class="posts__title">New customers who came back within 60 days</p>
        <div class="posts__plot">
          <span class="posts__grid posts__grid--40"><i>40%</i></span>
          <span class="posts__grid posts__grid--20"><i>20%</i></span>
          <span class="posts__grid posts__grid--0"><i>0%</i></span>

          <template v-for="p in others" :key="p.name">
            <button type="button" class="dot" :style="{ left: p.x, bottom: p.y }">
              <span class="dot__tip"><b>{{ p.name }}</b><br />{{ p.note }}</span>
            </button>
          </template>
          <button type="button" class="dot dot--verde"><span class="dot__tip"><b>Pastelito Verde</b><br />+35% sales, 41% came back</span></button>
          <span class="posts__label posts__label--verde"><b>Pastelito Verde</b><br />41% came back</span>
          <button type="button" class="dot dot--nube"><span class="dot__tip dot__tip--left"><b>Ube Nube</b><br />+180% sales, 9% came back</span></button>
          <span class="posts__label posts__label--nube"><b>Ube Nube</b><i><br />9% came back</i></span>
        </div>
        <div class="posts__ticks" aria-hidden="true"><span class="at-0">0</span><span class="at-50">+50%</span><span class="at-100">+100%</span><span class="at-150">+150%</span><span class="at-200">+200%</span></div>
        <p class="posts__axis">Sales lift from the post</p>
        <p class="posts__key">
          <span><i class="is-verde"></i>Pastelito Verde</span>
          <span><i class="is-nube"></i>Ube Nube</span>
          <span><i></i>Other posts</span>
        </p>
      </div>

      <div class="posts__right">
        <img class="posts__photo" :src="photo" alt="A flaky pastry cut open to show its guava filling" />
        <h2 class="posts__headline">The posts that matter are the ones people come back for.</h2>
        <p class="posts__text">The Pastelito Verde lifted sales by only 35%. It then became a permanent top-five item.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.posts { width: 100%; box-sizing: border-box; padding: 72px 80px; background: #faf6ec; color: #4a5a45; font-family: 'DM Sans', sans-serif; }
.posts__inner { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 80px; max-width: 1280px; margin: 0 auto; }
.posts__left { display: flex; flex-direction: column; }
.posts__title { margin: 0 0 24px; font-size: 18px; line-height: 24px; font-weight: 600; color: #2f4a2a; }
.posts__plot { position: relative; flex: 1 1 auto; min-height: 320px; margin-left: 48px; }
.posts__grid { position: absolute; left: 0; right: 0; border-top: 1px solid #e6e0d0; }
.posts__grid i { position: absolute; right: 100%; top: -10px; margin-right: 12px; font-size: 14px; line-height: 20px; font-style: normal; }
.posts__grid--0 { bottom: 0; }
.posts__grid--20 { bottom: 40%; }
.posts__grid--40 { bottom: 80%; }

/* The dot is small, the clickable area is 32px or more */
.dot { position: absolute; width: 32px; height: 32px; margin: 0 0 -16px -16px; padding: 0; border: 0; border-radius: 50%; background: radial-gradient(circle, #517545 8px, transparent 9px); cursor: pointer; }
.dot:hover, .dot:focus-visible { z-index: 3; }
.dot--verde { left: 17.5%; bottom: 82%; width: 44px; height: 44px; margin: 0 0 -22px -22px; background: radial-gradient(circle, #b23a2a 17px, transparent 18px); }
.dot--nube { left: 90%; bottom: 18%; width: 44px; height: 44px; margin: 0 0 -22px -22px; background: radial-gradient(circle, #7b5ea7 13px, transparent 14px); }
.dot__tip { position: absolute; left: 50%; bottom: 100%; display: none; padding: 10px 14px; border-radius: 6px; background: #22371f; color: #fff; font: 400 15px/21px 'DM Sans', sans-serif; text-align: left; white-space: nowrap; transform: translateX(-50%); }
.dot:hover .dot__tip, .dot:focus-visible .dot__tip { display: block; }
.dot__tip--left { left: auto; right: 0; transform: none; }
.posts__label { position: absolute; font-size: 16px; line-height: 21px; color: #2f4a2a; pointer-events: none; }
.posts__label--verde { left: calc(17.5% + 28px); bottom: 82%; transform: translateY(50%); }
.posts__label--nube { right: 0; bottom: calc(18% + 20px); text-align: right; }

.posts__label i { font-style: normal; }

.posts__ticks { position: relative; height: 20px; margin: 10px 0 0 48px; font-size: 14px; line-height: 20px; }
.posts__ticks span { position: absolute; transform: translateX(-50%); }
.posts__ticks .at-0 { left: 0; transform: none; }
.posts__ticks .at-50 { left: 25%; }
.posts__ticks .at-100 { left: 50%; }
.posts__ticks .at-150 { left: 75%; }
.posts__ticks .at-200 { right: 0; transform: none; }
.posts__axis { margin: 4px 0 0 48px; font-size: 16px; line-height: 22px; font-weight: 600; color: #2f4a2a; }
.posts__key { display: flex; flex-wrap: wrap; gap: 8px 24px; margin: 20px 0 0 48px; font-size: 16px; line-height: 22px; }
.posts__key span { display: inline-flex; align-items: center; gap: 8px; }
.posts__key i { width: 14px; height: 14px; border-radius: 50%; background: #517545; }
.posts__key .is-verde { background: #b23a2a; }
.posts__key .is-nube { background: #7b5ea7; }

.posts__photo { display: block; width: 100%; height: 280px; object-fit: cover; object-position: 50% 60%; }
.posts__headline { margin: 28px 0 0; text-wrap: balance; font-family: Fraunces, Georgia, serif; font-size: 38px; line-height: 42px; font-weight: 700; letter-spacing: -0.015em; color: #2f4a2a; }
.posts__text { margin: 16px 0 0; font-size: 18px; line-height: 28px; }

@media (max-width: 1099px) {
  .posts { padding: 64px 40px; }
  .posts__inner { gap: 48px; }
  .posts__headline { font-size: 30px; line-height: 34px; }
}
@media (max-width: 767px) {
  .posts { padding: 56px 20px; }
  .posts__inner { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .posts__plot { flex: none; height: 300px; min-height: 0; }
  .posts__key { margin-left: 0; }
  .posts__photo { height: 240px; }
  .posts__label--nube { bottom: calc(18% - 38px); }
  .posts__label--nube i { display: none; }
  .dot__tip { white-space: normal; width: 150px; }
}
</style>
