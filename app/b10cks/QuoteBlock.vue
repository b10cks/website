<script setup lang="ts">
import type { B10cksQuoteBlock } from '~/b10cks/types'

defineProps<{ block: B10cksQuoteBlock }>()
</script>

<template>
  <LazySectionQuote
    :block="block"
    hydrate-on-visible
  />
</template>
