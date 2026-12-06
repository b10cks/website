<script setup lang="ts">
import type { B10cksStatsBand } from '~/b10cks/types'

defineProps<{ block: B10cksStatsBand }>()
</script>

<template>
  <LazySectionStatsBand
    :block="block"
    hydrate-on-visible
  />
</template>
