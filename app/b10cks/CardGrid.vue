<script setup lang="ts">
import type { B10cksCardGrid } from '~/b10cks/types'

defineProps<{ block: B10cksCardGrid }>()
</script>

<template>
  <LazySectionCardGrid
    :block="block"
    hydrate-on-visible
  />
</template>
