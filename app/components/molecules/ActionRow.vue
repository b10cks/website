<script setup lang="ts">
import type { B10cksButton, B10cksCommandLine } from '~/b10cks/types'

/** Renders CMS actions: buttons and copyable commands in one wrapping row. */
withDefaults(
  defineProps<{
    actions?: Array<B10cksButton | B10cksCommandLine>
    align?: 'start' | 'center'
  }>(),
  { align: 'start' }
)
</script>

<template>
  <div
    v-if="actions?.length"
    :class="['flex flex-wrap items-center gap-3', align === 'center' && 'justify-center']"
  >
    <B10cksComponent
      v-for="action in actions"
      :key="action.id"
      :block="action"
    />
  </div>
</template>
