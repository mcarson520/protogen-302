<template>
  <svg viewBox="0 0 102 90" aria-hidden="true" class="order-icon">
    <path d="M40 4l-5 20" fill="none" stroke="#22371F" stroke-width="4" stroke-linecap="round" />
    <path d="M11 24h44l-5 52a5 5 0 0 1-5 4.5H21a5 5 0 0 1-5-4.5z" fill="#FFF9EC" stroke="#22371F" stroke-width="2.5" stroke-linejoin="round" />

    <!-- paired only: matcha -->
    <path v-if="paired" d="M12.4 34h41.2l-2.3 24c-7 4-13-3-20 0-6 3-11 2-16.6-1z" fill="#6E9458" />

    <rect x="7" y="19" width="52" height="7" :rx="paired ? 3.5 : 3.5" :fill="paired ? '#FFF9EC' : '#F5B5A8'" stroke="#22371F" stroke-width="2.5" />

    <!-- paired only: croissant (pink halo, body, ridges) -->
    <path v-if="paired" d="M43 82C38 66 50 50 70 50s32 16 27 32c-2 5-10 4-13-1-3-6-8-8-14-8s-11 2-14 8c-3 5-11 6-13 1z" fill="#E9A23B" stroke="#F5B5A8" stroke-width="7" stroke-linejoin="round" />
    <path v-if="paired" d="M43 82C38 66 50 50 70 50s32 16 27 32c-2 5-10 4-13-1-3-6-8-8-14-8s-11 2-14 8c-3 5-11 6-13 1z" fill="#E9A23B" stroke="#22371F" stroke-width="2.5" stroke-linejoin="round" />
    <path v-if="paired" d="M49 60q8 5 9 17M61 52q4 9 3 21M79 52q-4 9-3 21M91 60q-8 5-9 17" fill="none" stroke="#22371F" stroke-width="2.2" stroke-linecap="round" />
  </svg>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  paired?: boolean
}>(), {
  paired: true
})
</script>

<style scoped>
.order-icon {
  width: 100%;
  height: auto;
  display: block;
}
</style>
