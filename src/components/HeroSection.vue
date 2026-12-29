<template>
  <div class="hero-section">
    <div class="hero-background">
      <StoryPhoto photo-key="hero" eager class="hero-photo" />
      <div class="hero-fade"></div>
    </div>

    <div class="hero-container">
      <div class="hero-content">
        <h1 class="hero-title">Built to last</h1>
        <p class="hero-subtitle">A growth plan for Matchita, a Miami matcha bakery.</p>
        <button class="hero-cta" @click="scrollTo('question')">
          Start the story
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import StoryPhoto from './StoryPhoto.vue'

const scrollTo = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<style scoped>
.hero-section {
  position: relative;
  min-height: clamp(760px, 56vw, 860px);
  overflow: hidden;
}

.hero-background {
  position: absolute;
  inset: 0;
  display: flex;
}

.hero-photo {
  width: 100%;
  height: 100%;
  flex: 1;
}

.hero-fade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(250, 246, 236, 0.72) 0,
    rgba(250, 246, 236, 0.72) 30%,
    rgba(250, 246, 236, 0) 52%
  );
}

@media (max-width: 1024px) {
  .hero-fade {
    background: linear-gradient(
      180deg,
      rgba(230, 221, 207, 0) 0,
      rgba(230, 221, 207, 1) 100%
    );
  }

  .hero-section {
    background-color: var(--sand);
    min-height: auto;
  }
}

.hero-container {
  position: relative;
  z-index: 10;
  height: 100%;
  display: flex;
  align-items: center;
  padding: clamp(40px, 5vw, 80px) clamp(20px, 5.5vw, 80px);
  max-width: 1400px;
  margin: 0 auto;
}

.hero-content {
  max-width: 560px;
}

.hero-title {
  font-family: var(--font-family-serif);
  font-weight: var(--font-weight-bold);
  font-size: clamp(64px, 9vw, 136px);
  line-height: 0.92;
  color: var(--deep);
  margin: 0 0 1.5rem 0;
  word-spacing: 100vw;
}

.hero-subtitle {
  font-size: 21px;
  line-height: 1.6;
  color: var(--body);
  margin: 0 0 2rem 0;
  max-width: 52ch;
}

.hero-cta {
  padding: 12px 28px;
  background-color: var(--forest);
  color: var(--white);
  border: none;
  border-radius: var(--radius-full);
  font-weight: var(--font-weight-semibold);
  font-size: 16px;
  cursor: pointer;
  transition: background-color var(--transition-fast);
  min-height: 44px;
}

.hero-cta:hover {
  background-color: var(--deep);
}

@media (max-width: 1024px) {
  .hero-background {
    position: static;
    height: clamp(300px, 40vw, 500px);
  }

  .hero-container {
    position: static;
    background-color: var(--sand);
    min-height: auto;
  }

  .hero-fade {
    display: none;
  }
}
</style>
