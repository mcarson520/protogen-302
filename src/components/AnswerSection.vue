<script setup lang="ts">
import ColorBlock from './ColorBlock.vue'
import StoryPhoto from './StoryPhoto.vue'
</script>

<template>
  <div>
    <!-- Answer Photo Section -->
    <div class="answer-photo-wrapper">
      <StoryPhoto photo-key="new-shop" class="answer-photo" />
    </div>

    <!-- Answer Text Section -->
    <ColorBlock id="answer" background="forest">
      <div class="answer-container">
        <div class="answer-label">The answer</div>
        <h2 class="answer-headline">Open in Coconut Grove next. Lead with pastry and the Brisa.</h2>
        <p class="answer-description">The next shop should go where the regulars already live, not where the most people are posting.</p>
      </div>
    </ColorBlock>
  </div>
</template>

<style scoped>
.answer-photo-wrapper {
  width: 100%;
  height: clamp(360px, 42vw, 640px);
  overflow: hidden;
}

.answer-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.answer-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 1280px;
  margin: 0 auto;
  padding: clamp(56px, 7vw, 104px) clamp(20px, 5.5vw, 80px);
}

.answer-label {
  font-size: 15px;
  font-weight: var(--font-weight-semibold);
  color: var(--matcha);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
}

.answer-headline {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(40px, 5.6vw, 80px);
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--white);
  margin: 0;
  max-width: 20ch;
}

.answer-description {
  font-size: 16px;
  line-height: 1.6;
  color: var(--white);
  margin: 0;
  max-width: 52ch;
}
</style>
