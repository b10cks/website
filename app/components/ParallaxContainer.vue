<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core'
import { computed, inject, onMounted, onUnmounted, ref } from 'vue'
import type { Ref } from 'vue'

import type { B10cksAsset } from '~/b10cks/types'

const props = defineProps<{
  media: B10cksAsset
  aspectRatio?: string
  glow?: string
  loop?: boolean
}>()

const containerRef = ref<HTMLElement | null>(null)
const mediaRef = ref<HTMLImageElement | HTMLVideoElement | null>(null)
const preferredReducedMotion = usePreferredReducedMotion()
const disableParallax = inject<Readonly<Ref<boolean>> | undefined>(
  'cardsScrollDisableParallax',
  undefined
)

const { progress } = useScrollProgress(containerRef)

const PARALLAX_FACTOR = 0.2
const MEDIA_SCALE = 1.15

const mediaTransform = computed(() => {
  if (!containerRef.value || preferredReducedMotion.value === 'reduce' || disableParallax?.value) {
    return ''
  }

  const offsetY = -containerRef.value.offsetHeight * PARALLAX_FACTOR * (progress.value - 0.5)

  return `translateY(${offsetY}px) scale(${MEDIA_SCALE})`
})

const mediaTransitionStyle = computed(() => {
  return preferredReducedMotion.value === 'reduce' ? '' : 'transition: transform 0.1s ease-out;'
})

const isVideo = computed(() => {
  const extension = props.media.filename.split('.').pop()?.toLowerCase()
  return ['mp4', 'webm', 'ogg'].includes(extension || '')
})

const glowStyle = computed(() => {
  return props.glow && isVideo.value ? { 'box-shadow': `1rem 1rem 2rem rgba(0, 0, 0, 1)` } : {}
})

const ariaLabel = computed(() => {
  return props.media.alt || (isVideo.value ? 'Video content' : 'Image content')
})

const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' || event.key === ' ') {
    const videoElement = mediaRef.value as HTMLVideoElement
    if (videoElement && isVideo.value) {
      if (videoElement.paused) {
        videoElement.play()
      } else {
        videoElement.pause()
      }
    }
  }
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const videoElement = mediaRef.value as HTMLVideoElement
      if (isVideo.value && videoElement) {
        if (entry.isIntersecting) {
          videoElement.play()
        } else {
          videoElement.currentTime = 0
          videoElement.pause()
        }
      }
    })
  })

  if (containerRef.value) {
    observer.observe(containerRef.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})

const wrapperClass = computed(() => {
  const aspect = {
    '16x9': 'aspect-[16/9]',
    '4x3': 'aspect-[4/3]',
    '1x1': 'aspect-[1/1]',
    '5x4': 'aspect-[5/4]',
    '4x5': 'aspect-[4/5]',
    '3x4': 'aspect-[3/4]',
    '3x2': 'aspect-[3/2]',
    '21x10': 'aspect-[21/10]',
  }[props.aspectRatio || '16x9']

  return [
    'relative overflow-hidden rounded-xl',
    aspect,
    props.glow && 'shadow-soft-lg',
    'after:absolute after:inset-0 after:block after:rounded-xl after:border after:border-gray-100/10 after:content-[""]',
  ]
})
</script>

<template>
  <figure class="relative">
    <img
      v-if="!isVideo && glow"
      :src="`${media.url}`"
      :alt="media.data?.alt"
      class="absolute size-full scale-110 blur-[4rem]"
      :style="{ opacity: parseInt(glow) / 100 }"
      aria-hidden="true"
    />
    <div
      ref="containerRef"
      :class="wrapperClass"
      :aria-label="ariaLabel"
      :tabindex="isVideo ? 0 : -1"
      role="img"
      :style="glowStyle"
      @keydown="handleKeyDown"
    >
      <div
        class="absolute inset-0"
        :style="[{ transform: mediaTransform }, mediaTransitionStyle]"
        aria-hidden="true"
      >
        <img
          v-if="!isVideo"
          ref="mediaRef"
          :src="`${media.url}`"
          :alt="media.data.alt"
          class="absolute size-full origin-top object-cover"
        />
        <video
          v-else
          ref="mediaRef"
          :src="media.url"
          class="absolute size-full origin-top object-cover"
          muted
          playsinline
          :loop="loop"
          :aria-label="media.data.alt"
        />
      </div>
      <div class="sr-only">
        {{ media.data.description }}
      </div>
      <slot />
    </div>
  </figure>
</template>
