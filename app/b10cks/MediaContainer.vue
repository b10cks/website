<script setup lang="ts">
import type { B10cksMediaContainer } from '~/b10cks/types'

const props = defineProps<{ block: B10cksMediaContainer }>()

const cornerBugPosition = computed(() => {
  return {
    tl: 'left-0 top-0',
    tr: 'right-0 top-0',
    bl: 'left-0 bottom-0',
    br: 'right-0 bottom-0',
  }[props.block.cornerBugPosition || 'br']
})
</script>

<template>
  <ParallaxContainer
    :media="block.media"
    :aspect-ratio="block.aspectRatio"
    :glow="block.glow"
    :loop="block.loop"
  >
    <div
      v-if="block.cornerBug"
      :class="['absolute p-4 lg:p-8', cornerBugPosition]"
    >
      <img
        v-if="block.cornerBug.url"
        :src="`${block.cornerBug.url}`"
        :alt="block.cornerBug.data?.alt"
        class="h-6"
      />
    </div>
  </ParallaxContainer>
</template>
