<template>
  <section :id="id" class="color-block" :class="[`bg-${background}`, { 'split': split }]">
    <div class="color-block-inner">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
interface Props {
  id?: string
  background: string
  split?: boolean
}

withDefaults(defineProps<Props>(), {
  split: false,
})
</script>

<style scoped>
.color-block {
  width: 100%;
  padding: clamp(56px, 7vw, 104px) clamp(20px, 5.5vw, 80px);
}

.color-block-inner {
  max-width: 1280px;
  margin: 0 auto;
}

.split {
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.split .color-block-inner {
  display: contents;
}

/* Background color classes */
.bg-cream { background-color: var(--cream); }
.bg-pale { background-color: var(--pale); }
.bg-sand { background-color: var(--sand); }
.bg-matcha { background-color: var(--matcha); }
.bg-guava { background-color: var(--guava); }
.bg-mango { background-color: var(--mango); }
.bg-forest { background-color: var(--forest); }
.bg-deep { background-color: var(--deep); }
.bg-white { background-color: var(--white); }

/* Split mode responsive stacking */
@media (max-width: 1024px) {
  .split {
    grid-template-columns: 1fr;
  }

  .split > :nth-child(2) {
    order: -1;
  }
}

/* When each half would be under 420px, stack */
@media (max-width: 840px) {
  .split {
    grid-template-columns: 1fr;
  }

  .split > :nth-child(2) {
    order: -1;
  }
}
</style>
