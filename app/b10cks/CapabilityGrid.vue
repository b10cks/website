<script setup lang="ts">
import type { B10cksCapabilityGrid } from '~/b10cks/types'

defineProps<{ block: B10cksCapabilityGrid }>()
</script>

<template>
  <LazySectionCapabilityGrid
    :block="block"
    hydrate-on-visible
  />
</template>
