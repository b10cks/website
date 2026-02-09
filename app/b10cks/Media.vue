<script setup lang="ts">

import type { B10cksMedia } from '~/b10cks/types'

const containerRef = ref<HTMLElement | null>(null)
const mediaRef = ref<HTMLImageElement | HTMLVideoElement | null>(null)
const props = defineProps<{ block: B10cksMedia }>()
const isVideo = computed(() => {
  return props.block.media.mime_type.startsWith('video/')
})

let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const videoElement = mediaRef.value as HTMLVideoElement
        if (isVideo.value && videoElement) {
          if (entry.isIntersecting) {
            videoElement.play()
          }
          else {
            videoElement.currentTime = 0
            videoElement.pause()
          }
        }
      })
    },
  )

  if (containerRef.value) {
    observer.observe(containerRef.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<template>
  <figure
    ref="containerRef"
    class=""
  >
    <img
      v-if="!isVideo"
      ref="mediaRef"
      :src="`${block.media.url}`"
      :alt="block.media.data?.alt"
      class="size-full object-cover"
    >
    <video
      v-else
      ref="mediaRef"
      :src="block.media.url"
      class="size-full object-cover"
      muted
      playsinline
      :loop="block.loop"
      :aria-label="block.media.data?.alt"
    />
  </figure>
</template>
