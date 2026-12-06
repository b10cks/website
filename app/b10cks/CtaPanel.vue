<script setup lang="ts">
import type { B10cksCtaPanel } from '~/b10cks/types'

defineProps<{ block: B10cksCtaPanel }>()
</script>

<template>
  <LazySectionCtaPanel
    :block="block"
    hydrate-on-visible
  />
</template>
