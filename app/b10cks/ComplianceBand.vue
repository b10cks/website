<script setup lang="ts">
import type { B10cksComplianceBand } from '~/b10cks/types'

defineProps<{ block: B10cksComplianceBand }>()
</script>

<template>
  <LazySectionComplianceBand
    :block="block"
    hydrate-on-visible
  />
</template>
