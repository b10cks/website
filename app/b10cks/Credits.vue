<script setup lang="ts">
import type { B10cksCredits } from '~/b10cks/types'

defineProps<{ block: B10cksCredits }>()
</script>

<template>
  <LazySectionImprint
    :block="block"
    hydrate-never
  />
</template>
