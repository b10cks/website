<script setup lang="ts">
import { useElementBounding, usePreferredReducedMotion } from '@vueuse/core'

import type { B10cksOverlapHero } from '~/b10cks/types'

const props = defineProps<{ block: B10cksOverlapHero; isFirst: boolean }>()

const preferredReducedMotion = usePreferredReducedMotion()

const elementRef = ref(null)
const overlapRef = ref(null)
const containerRef = ref(null)

const { top, bottom } = useElementBounding(overlapRef)
const { height } = useElementBounding(containerRef)

const progress = computed(() => {
  if (!overlapRef.value) {
    return 0
  }
  return Math.max(0, Math.min(1, top.value / height.value))
})

const overlapProgress = computed(() => {
  if (!overlapRef.value) {
    return 0
  }
  return Math.max(0, Math.min(1, 1 - bottom.value / height.value))
})

const wrapperStyle = computed(() => {
  if (!overlapRef.value || preferredReducedMotion.value === 'reduce') {
    return {}
  }

  return {
    '--progress': 1 - progress.value,
    '--overlap-progress': overlapProgress.value,
  }
})

const processedBlocks = useProcessedBlocks(() => props.block.content)
const processedOverlapBlocks = useProcessedBlocks(() => props.block.overlap)

const hasOverlap = computed(() => {
  return processedOverlapBlocks.value.length > 0
})
</script>

<template>
  <section
    ref="elementRef"
    v-editable="block"
    class="content-full-width"
    :style="wrapperStyle"
  >
    <div
      ref="containerRef"
      class="sticky top-20 origin-[50%_-200%] transition-transform duration-300 ease-out motion-reduce:transform-none"
      :style="{
        transform: `scale(calc(1 - var(--progress) * 0.08))`,
        opacity: `calc(1 - var(--progress))`,
      }"
    >
      <div :class="['content-grid pt-36 xl:pt-48', hasOverlap ? 'pb-36 xl:pb-48' : 'pb-0']">
        <B10cksComponent
          v-for="(item, i) in processedBlocks"
          :key="item._uid"
          v-editable="item"
          :block="item"
          :style="item.style"
          :is-first="isFirst && i === 0"
          header-class="text-7xl"
        />
      </div>
    </div>
    <div
      ref="overlapRef"
      class="content-grid relative z-10 space-y-36 xl:space-y-48"
      :style="{
        opacity: `calc(1 - var(--overlap-progress))`,
      }"
    >
      <B10cksComponent
        v-for="item in processedOverlapBlocks"
        :key="item._uid"
        v-editable="item"
        :block="item"
      />
    </div>
  </section>
</template>

<style scoped></style>
