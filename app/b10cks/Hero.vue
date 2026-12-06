<script setup lang="ts">
import type { B10cksHero } from '~/b10cks/types'

defineProps<{ block: B10cksHero }>()
</script>

<template>
  <LazySectionHero
    :block="block"
    hydrate-on-visible
  />
</template>
