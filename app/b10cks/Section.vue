<script setup lang="ts">
import type { B10cksSection } from '@/b10cks/types'

const props = defineProps<{ block: B10cksSection; isFirst: boolean; joinedBelow?: boolean }>()

const SPACE = {
  none: '0px',
  sm: 'calc(var(--section-space) * 0.55)',
  md: 'calc(var(--section-space) * 0.8)',
  lg: 'var(--section-space)',
  xl: 'calc(var(--section-space) + 16px)',
  /** The opening section sits under the fixed header and needs room to read as a hero. */
  hero: 'calc(var(--section-space) * 1.35)',
} as const

const padding = computed(() => {
  const step = SPACE[props.block.padding ?? 'md']

  /*
   * 'None' is absolute. The joining flags and the first-section rule below only *tighten* a
   * section that asked for space; letting them run here would put padding back onto a section
   * that explicitly asked for none.
   */
  if (props.block.padding === 'none') {
    return { paddingTop: step, paddingBottom: step }
  }

  return {
    paddingTop: props.block.top ? SPACE.sm : props.isFirst ? SPACE.hero : step,
    paddingBottom: props.block.flushBottom
      ? '0px'
      : props.block.bottom || props.joinedBelow
        ? SPACE.sm
        : step,
  }
})

/*
 * A toned section paints its own surface over the fixed page frame, so it has to redraw the
 * rails and hatched gutters itself; SectionFrame does that in `paint` mode.
 */
const tone = computed(() => props.block.tone ?? 'default')
const toned = computed(() => tone.value !== 'default')

const HEADLESS = new Set(['whatsNewPill', 'drawingPlate', 'dimensionLine', 'divider', 'checklist'])

const headingIndex = computed(() =>
  (props.block.content ?? []).findIndex((item) => !HEADLESS.has(item.block))
)

function gapClass(item: { top?: boolean; bottom?: boolean }, index: number) {
  const previous = props.block.content?.[index - 1] as { bottom?: boolean } | undefined
  if (index === 0 || item.top || previous?.bottom) return ''
  return 'mt-12 lg:mt-16'
}
</script>

<template>
  <section
    v-editable="props.block"
    :style="{ '--accent': `var(--${block.accent || 'primary'})` }"
    :class="[
      'content-full-width relative overflow-x-clip lg:overflow-visible',
      toned && `tone-${tone} bg-background text-foreground`,
    ]"
  >
    <div
      class="relative"
      :style="padding"
    >
      <SectionFrame
        :rails="block.rails ?? 'solid'"
        :paint="toned"
      />
      <Background
        v-if="block.background?.length"
        :block="block.background[0]"
      />

      <div
        v-if="block.coordinateLeft || block.coordinateRight"
        aria-hidden="true"
        class="frame-layer content-grid"
      >
        <div class="relative">
          <span
            v-if="block.coordinateLeft"
            class="sheet-coordinate left-4 lg:left-6"
            >{{ block.coordinateLeft }}</span
          >
          <span
            v-if="block.coordinateRight"
            class="sheet-coordinate right-4 lg:right-6"
            >{{ block.coordinateRight }}</span
          >
        </div>
      </div>

      <div
        v-if="block.decor?.length"
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 select-none"
      >
        <DrawingPlate
          v-for="plate in block.decor"
          :key="plate.id"
          :block="plate"
          floating
        />
      </div>
      <div class="content-grid relative gap-y-0">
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
