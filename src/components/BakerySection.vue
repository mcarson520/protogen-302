<template>
  <ColorBlock id="bakery" background="cream">
    <div class="bakery-container">
      <div class="bakery-photo-wrapper">
        <StoryPhoto photo-key="bakery-case" class="bakery-photo" />
      </div>

      <div class="bakery-block">
        <div class="bakery-number">45%</div>
        <p class="bakery-text">of revenue at Little River and Coral Gables comes out of the pastry case.</p>
      </div>
    </div>
  </ColorBlock>
</template>

<script setup lang="ts">
import ColorBlock from './ColorBlock.vue'
import StoryPhoto from './StoryPhoto.vue'
</script>

<style scoped>
.bakery-container {
  position: relative;
  display: flex;
  flex-direction: column;
}

.bakery-photo-wrapper {
  width: calc(100% + clamp(20px, 5.5vw, 80px));
  margin-left: clamp(20px, 17vw, 300px);
  margin-right: calc(-1 * clamp(20px, 5.5vw, 80px));
  height: clamp(380px, 42vw, 640px);
  overflow: hidden;
}

.bakery-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bakery-block {
  background-color: var(--mango);
  padding: clamp(28px, 4vw, 56px);
  max-width: 620px;
  margin-left: 0;
  margin-top: calc(-1 * clamp(72px, 13vw, 220px));
  position: relative;
  z-index: 10;
}

.bakery-number {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(64px, 8vw, 120px);
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--deep);
  margin: 0 0 0.5rem 0;
}

.bakery-text {
  font-size: 18px;
  line-height: 1.6;
  color: var(--deep);
  margin: 0;
  max-width: 52ch;
}

@media (max-width: 768px) {
  .bakery-photo-wrapper {
    margin-left: 0;
  }

  .bakery-block {
    margin-left: 0;
    margin-right: 0;
  }
}
</style>
