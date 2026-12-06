<script setup lang="ts">
import type { B10cksCodeShowcase } from '~/b10cks/types'

defineProps<{ block: B10cksCodeShowcase }>()
</script>

<template>
  <LazySectionCodeShowcase
    :block="block"
    hydrate-on-visible
  />
</template>
