<script setup lang="ts">
import type { B10cksBentoSection } from '~/b10cks/types'

defineProps<{ block: B10cksBentoSection }>()
</script>

<template>
  <LazySectionBento
    :block="block"
    hydrate-on-visible
  />
</template>
