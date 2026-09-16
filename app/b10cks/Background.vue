<script setup lang="ts">
import type { B10cksBackground } from '@/b10cks/types'

const props = defineProps<{ block: B10cksBackground }>()

const bgClasses = computed(() => {
  return [
    {
      '': '',
      dark: 'bg-card',
      grid: 'bg-grid',
      stripes: 'bg-stripes',
      dots: 'bg-dots',
      cross: 'bg-cross',
    }[props.block.background ?? ''],
    {
      '': '',
      'linear-bottom': 'mask-linear-bottom',
      'radial-bottom': 'mask-radial-bottom',
      radial: 'mask-radial',
    }[props.block.mask ?? ''],
    {
      '': '',
      sm: 'bg-sm',
      lg: 'bg-lg',
    }[props.block.bgSize ?? ''],
  ]
})

/* Drafting crosses in the margins, the survey marks that anchor the grid on the hero sheet. */
const CROSSES = [
  'top-[180px] left-[6%]',
  'top-[180px] right-[6%]',
  'top-[500px] left-[6%]',
  'top-[500px] right-[6%]',
]
</script>

<template>
  <div
    :class="[bgClasses, 'pointer-events-none absolute inset-0']"
    aria-hidden="true"
  >
    <template v-if="block.background === 'grid'">
      <span
        v-for="cross in CROSSES"
        :key="cross"
        :class="['absolute hidden size-[13px] opacity-55 md:block', cross]"
        style="
          background:
            linear-gradient(var(--color-mark), var(--color-mark)) center / 100% 1px no-repeat,
            linear-gradient(var(--color-mark), var(--color-mark)) center / 1px 100% no-repeat;
        "
      />
    </template>
  </div>
</template>
