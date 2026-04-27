<script setup lang="ts">
import type { B10cksBackground } from '@/b10cks/types'

const props = defineProps<{ block: B10cksBackground }>()

const bgClasses = computed(() => {
  return [
    {
      '': '',
      dark: 'bg-gray-900',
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
</script>

<template>
  <div :class="[bgClasses, 'pointer-events-none absolute inset-0']" />
</template>
