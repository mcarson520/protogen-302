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
