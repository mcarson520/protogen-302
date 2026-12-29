<template>
  <nav class="story-nav">
    <div class="nav-container">
      <div class="nav-logo">
        <span class="logo-text">Matchita</span>
      </div>

      <div class="nav-links-desktop">
        <a href="#question" class="nav-link" :class="{ active: activeSection === 'question' }">
          The question
        </a>
        <a href="#investigation" class="nav-link" :class="{ active: activeSection === 'investigation' }">
          What the data says
        </a>
        <a href="#reality" class="nav-link" :class="{ active: activeSection === 'reality' }">
          The reality check
        </a>
        <a href="#answer" class="nav-link" :class="{ active: activeSection === 'answer' }">
          The answer
        </a>
      </div>

      <div class="nav-menu-mobile">
        <button class="menu-btn" @click="showMenu = !showMenu" aria-label="Open menu">
          <span>Chapters</span>
        </button>
        <div v-if="showMenu" class="menu-dropdown">
          <a href="#question" class="menu-link" @click="showMenu = false">The question</a>
          <a href="#investigation" class="menu-link" @click="showMenu = false">What the data says</a>
          <a href="#reality" class="menu-link" @click="showMenu = false">The reality check</a>
          <a href="#answer" class="menu-link" @click="showMenu = false">The answer</a>
        </div>
      </div>

      <button class="nav-cta" @click="scrollTo('plan')">
        See the plan
      </button>
    </div>

    <div class="nav-progress">
      <div class="progress-bar" :style="{ width: scrollProgress + '%' }"></div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const showMenu = ref(false)
const scrollProgress = ref(0)
const activeSection = ref<string>('question')

const updateProgress = () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const scrolled = window.scrollY
  scrollProgress.value = (scrolled / docHeight) * 100

  // Update active section based on scroll position
  const sections = ['question', 'investigation', 'reality', 'answer']
  for (const section of sections) {
    const element = document.getElementById(section)
    if (element) {
      const rect = element.getBoundingClientRect()
      if (rect.top < 200) {
        activeSection.value = section
      }
    }
  }
}

const scrollTo = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
  showMenu.value = false
}

onMounted(() => {
  window.addEventListener('scroll', updateProgress)
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress)
})
</script>

<style scoped>
.story-nav {
  position: sticky;
  top: 0;
  background-color: var(--cream);
  border-bottom: 1px solid var(--line);
  z-index: 100;
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5.5vw, 80px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  min-height: 72px;
}

.nav-logo {
  flex-shrink: 0;
}

.logo-text {
  font-family: var(--font-family-serif);
  font-size: 24px;
  font-weight: var(--font-weight-bold);
  color: var(--forest);
}

.nav-links-desktop {
  display: none;
  gap: 1.5rem;
  flex: 1;
  justify-content: center;
}

@media (min-width: 1024px) {
  .nav-links-desktop {
    display: flex;
  }
}

.nav-link {
  font-size: 16px;
  color: var(--body);
  text-decoration: none;
  transition: color var(--transition-fast);
  position: relative;
  padding-bottom: 4px;
}

.nav-link:hover,
.nav-link.active {
  color: var(--forest);
  font-weight: var(--font-weight-semibold);
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--forest);
}

.nav-menu-mobile {
  display: flex;
  position: relative;
}

@media (min-width: 1024px) {
  .nav-menu-mobile {
    display: none;
  }
}

.menu-btn {
  background: none;
  border: none;
  font-size: 16px;
  color: var(--forest);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  padding: 8px 12px;
  border-radius: var(--radius-md);
  transition: background-color var(--transition-fast);
}

.menu-btn:hover {
  background-color: var(--pale);
}

.menu-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: var(--cream);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  margin-top: 8px;
  min-width: 200px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.menu-link {
  display: block;
  padding: 12px 16px;
  color: var(--body);
  text-decoration: none;
  transition: background-color var(--transition-fast);
  border-bottom: 1px solid var(--pale);
}

.menu-link:last-child {
  border-bottom: none;
}

.menu-link:hover {
  background-color: var(--pale);
  color: var(--forest);
}

.nav-cta {
  flex-shrink: 0;
  padding: 10px 20px;
  background-color: var(--forest);
  color: var(--white);
  border: none;
  border-radius: var(--radius-full);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  transition: background-color var(--transition-fast);
  font-size: 16px;
}

.nav-cta:hover {
  background-color: var(--deep);
}

.nav-progress {
  height: 2px;
  background-color: var(--pale);
}

.progress-bar {
  height: 100%;
  background-color: var(--forest);
  transition: width 100ms linear;
}
</style>
