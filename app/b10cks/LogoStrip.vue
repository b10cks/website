<script setup lang="ts">
import type { B10cksLogoStrip } from '~/b10cks/types'

defineProps<{ block: B10cksLogoStrip }>()
</script>

<template>
  <LazySectionLogoStrip
    :block="block"
    hydrate-never
  />
</template>
