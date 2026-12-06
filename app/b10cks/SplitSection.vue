<script setup lang="ts">
import type { B10cksSplitSection } from '~/b10cks/types'

defineProps<{ block: B10cksSplitSection }>()
</script>

<template>
  <LazySectionSplit
    :block="block"
    hydrate-on-visible
  />
</template>
