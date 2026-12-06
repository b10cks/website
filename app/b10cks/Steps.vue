<script setup lang="ts">
import type { B10cksSteps } from '~/b10cks/types'

defineProps<{ block: B10cksSteps }>()
</script>

<template>
  <LazySectionSteps
    :block="block"
    hydrate-never
  />
</template>
