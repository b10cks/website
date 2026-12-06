<script setup lang="ts">
import type { B10cksFaqSection } from '~/b10cks/types'

defineProps<{ block: B10cksFaqSection }>()
</script>

<template>
  <LazySectionFaq
    :block="block"
    hydrate-never
  />
</template>
