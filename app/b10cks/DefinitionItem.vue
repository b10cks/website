<script setup lang="ts">
import type { B10cksDefinitionItem } from '~/b10cks/types'

defineProps<{ block: B10cksDefinitionItem }>()
</script>

<template>
  <DefinitionRow
    v-editable="block"
    :block-id="block.id"
    :term="block.term"
    :definition="block.definition"
  />
</template>
