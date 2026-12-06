<script setup lang="ts">
import type { B10cksComparisonTable } from '~/b10cks/types'

defineProps<{ block: B10cksComparisonTable }>()
</script>

<template>
  <LazySectionComparisonTable
    :block="block"
    hydrate-never
  />
</template>
