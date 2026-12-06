<script setup lang="ts">
/**
 * The b10cks mark: a 5×5 grid of cells drawn as individual squares, so hovering the logo can
 * nudge each cell on its own.
 */
withDefaults(defineProps<{ wordmark?: boolean }>(), { wordmark: true })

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
  <span class="group/mark inline-flex items-center gap-2.5 text-ink">
    <svg
      viewBox="0 0 5 5"
      class="size-[22px] overflow-visible"
      aria-hidden="true"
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
        :style="{ '--dx': `${(x - 2) * 0.08}px`, '--dy': `${(y - 2) * 0.08}px`, transitionDelay: `${i * 12}ms` }"
      />
    </svg>
    <span
      v-if="wordmark"
      class="text-[1.1875rem] font-[580] tracking-[-0.03em]"
      >b10cks</span
    >
  </span>
</template>
