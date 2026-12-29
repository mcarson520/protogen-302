<template>
  <img
    :src="photoUrl"
    :alt="photoData?.alt || 'Photo'"
    :style="{
      objectFit: 'cover',
      objectPosition: photoData?.objectPosition || '50% 50%',
    }"
    class="story-photo"
    :loading="eager ? 'eager' : 'lazy'"
    :width="1200"
    :height="675"
    @error="handleError"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getPhoto, getPhotoUrl } from '../data/photos'

interface Props {
  photoKey: string
  eager?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  eager: false,
})

const photoData = computed(() => getPhoto(props.photoKey))
const photoUrl = computed(() => getPhotoUrl(props.photoKey))

const handleError = (event: Event) => {
  const img = event.target as HTMLImageElement
  console.warn(`Failed to load photo: ${props.photoKey}`)
  img.style.backgroundColor = 'var(--line)'
}
</script>

<style scoped>
.story-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
