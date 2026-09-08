<script setup lang="ts">
import type { B10cksDivider } from './types'

const props = defineProps<{ block: B10cksDivider }>()
</script>

<template>
  <StripeBand
    v-editable="props.block"
    :height="props.block.height ?? 'sm'"
    :label-left="props.block.labelLeft"
    :label-right="props.block.labelRight"
  />
</template>
