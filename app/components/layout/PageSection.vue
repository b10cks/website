<script setup lang="ts">
/**
 * Every CMS section sits in one of these: a seam on top (hairline with crosses at the rails) and
 * the framed column with consistent vertical rhythm. `inset` keeps text off the rails; turn it off
 * for content that should touch them, like hairline grids.
 */
withDefaults(
  defineProps<{
    as?: 'section' | 'div' | 'header'
    pad?: 'none' | 'sm' | 'md' | 'lg'
    seam?: boolean
    inset?: boolean
  }>(),
  { as: 'section', pad: 'lg', seam: true, inset: true }
)
</script>

<template>
  <component
    :is="as"
    :class="['relative', seam && 'seam']"
  >
    <template v-if="seam">
      <span
        class="seam-mark seam-mark-start"
        aria-hidden="true"
      />
      <span
        class="seam-mark seam-mark-end"
        aria-hidden="true"
      />
    </template>
    <div
      :class="[
        'frame relative',
        inset && 'px-[clamp(20px,4vw,56px)]',
        {
          none: '',
          sm: 'py-12 md:py-16',
          md: 'py-16 md:py-24',
          lg: 'py-20 md:py-32',
        }[pad],
      ]"
    >
      <slot />
    </div>
  </component>
</template>
