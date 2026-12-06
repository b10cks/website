<script setup lang="ts">
import type { B10cksCommandLine } from '~/b10cks/types'

defineProps<{ block: B10cksCommandLine }>()
</script>

<template>
  <CommandCopy
    v-editable="block"
    :command="block.command"
    :caption="block.caption"
  />
</template>
