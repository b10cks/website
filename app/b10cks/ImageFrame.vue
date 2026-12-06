<script setup lang="ts">
import type { B10cksImageFrame } from '~/b10cks/types'

defineProps<{ block: B10cksImageFrame }>()
</script>

<template>
  <LazySectionImageFrame
    :block="block"
    hydrate-never
  />
</template>
