<script setup lang="ts">
import type { B10cksDrawingPlate } from './types'
const props = defineProps<{ block: B10cksDrawingPlate; floating?: boolean }>()

const width = computed(
  () =>
    ({ sm: 'w-32 lg:w-40', md: 'w-40 lg:w-52', lg: 'w-[220px] lg:w-[315px]' })[
      props.block.size ?? 'md'
    ]
)
const floatClass = computed(() => {
  if (!props.floating || props.block.placement === 'inline') return ''
  return [
    'pointer-events-none absolute top-32 hidden opacity-65 xl:block',
    props.block.placement === 'right' ? 'right-12' : 'left-12',
  ]
})
</script>

<template>
  <div
    v-editable="block"
    :class="['plate-host', width, floatClass, floatClass ? '' : 'mx-auto']"
  >
    <TechnicalDrawing
      :drawing="block.drawing"
      :note="block.note"
      :animate="block.animate ?? 'none'"
    />
  </div>
</template>
