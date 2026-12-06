<script setup lang="ts">
import type { B10cksFeatureTabs } from '~/b10cks/types'

defineProps<{ block: B10cksFeatureTabs }>()
</script>

<template>
  <LazySectionFeatureTabs
    :block="block"
    hydrate-on-visible
  />
</template>
