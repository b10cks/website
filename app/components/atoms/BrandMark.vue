<script setup lang="ts">
/**
 * The b10cks mark: a 5×5 grid of cells drawn as individual squares, so hovering the logo can
 * nudge each cell on its own. It scales with the font size; pass `label` when the mark stands
 * alone and needs an accessible name, otherwise it is decorative.
 */
defineProps<{ label?: string }>()

const cells = [
  [0, 0],
  [0, 1],
  [0, 2],
  [0, 3],
  [2, 0],
  [3, 0],
  [2, 2],
  [4, 1],
  [4, 2],
  [4, 3],
  [1, 4],
  [2, 4],
  [3, 4],
  [4, 4],
] as const
</script>

<template>
  <svg
    viewBox="0 0 5 5"
    class="group/mark size-[1.375em] shrink-0 overflow-visible text-ink"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  >
    <rect
      v-for="([x, y], i) in cells"
      :key="i"
      :x="x"
      :y="y"
      width="1"
      height="1"
      fill="currentColor"
      class="transition-transform duration-500 ease-spring group-hover/mark:[transform:translate(var(--dx),var(--dy))]"
      :style="{
        '--dx': `${(x - 2) * 0.08}px`,
        '--dy': `${(y - 2) * 0.08}px`,
        transitionDelay: `${i * 12}ms`,
      }"
    />
  </svg>
</template>
