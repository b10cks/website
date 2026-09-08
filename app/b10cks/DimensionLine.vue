<script setup lang="ts">
import type { B10cksDimensionLine } from './types'

defineProps<{ block: B10cksDimensionLine }>()
</script>

<template>
  <p
    v-editable="block"
    class="dimension rail-pad"
  >
    <span v-editable-field="{ id: block.id, field: 'label' }">{{ block.label }}</span>
  </p>
</template>
