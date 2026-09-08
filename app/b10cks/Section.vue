<script setup lang="ts">
import type { B10cksSection } from '@/b10cks/types'

const props = defineProps<{ block: B10cksSection; isFirst: boolean; joinedBelow?: boolean }>()

const SPACE = {
  sm: 'calc(var(--section-space) * 0.55)',
  md: 'calc(var(--section-space) * 0.8)',
  lg: 'var(--section-space)',
  xl: 'calc(var(--section-space) + 16px)',
} as const

const padding = computed(() => {
  const step = SPACE[props.block.padding ?? 'md']

  return {
    paddingTop: props.block.top ? SPACE.sm : props.isFirst ? SPACE.md : step,
    paddingBottom: props.block.bottom || props.joinedBelow ? SPACE.sm : step,
  }
})

const HEADLESS = new Set(['whatsNewPill', 'drawingPlate', 'dimensionLine', 'divider', 'checklist'])

const headingIndex = computed(() =>
  (props.block.content ?? []).findIndex((item) => !HEADLESS.has(item.block))
)

function gapClass(item: { top?: boolean; bottom?: boolean }, index: number) {
  const previous = props.block.content?.[index - 1] as { bottom?: boolean } | undefined
  if (index === 0 || item.top || previous?.bottom) return ''
  return 'mt-11 xl:mt-16'
}
</script>

<template>
  <section
    v-editable="props.block"
    :style="{ '--accent': `var(--${block.accent || 'primary'})` }"
    class="content-full-width relative overflow-x-clip lg:overflow-visible"
  >
    <div
      class="relative"
      :style="padding"
    >
      <SectionFrame
        :rails="block.rails ?? 'solid'"
        :gutter="block.gutter ?? 'hatch'"
      />
      <Background
        v-if="block.background?.length"
        :block="block.background[0]"
      />

      <div
        v-if="block.coordinateLeft || block.coordinateRight || block.decor?.length"
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 select-none"
      >
        <span
          v-if="block.coordinateLeft"
          class="sheet-coordinate left-6"
          >{{ block.coordinateLeft }}</span
        >
        <span
          v-if="block.coordinateRight"
          class="sheet-coordinate right-6"
          >{{ block.coordinateRight }}</span
        >
        <DrawingPlate
          v-for="plate in block.decor ?? []"
          :key="plate.id"
          :block="plate"
          floating
        />
      </div>
      <div class="content-grid relative">
        <B10cksComponent
          v-for="(item, index) in props.block.content"
          :key="item.id"
          :block="item"
          :class="gapClass(item, index)"
          :is-first="isFirst && index === headingIndex"
        />
      </div>
    </div>
  </section>
</template>
