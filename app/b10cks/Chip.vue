<script setup lang="ts">
import type { B10cksChip } from './types'

/** Standalone chip: a framed mono badge, e.g. the licence note above a hero headline. */
defineProps<{ block: B10cksChip }>()
</script>

<template>
  <span
    v-editable="block"
    class="inline-flex w-fit max-w-full justify-self-center border border-border-strong p-[3px]"
    :style="block.accent ? { '--accent': `var(--${block.accent})` } : undefined"
  >
    <span
      class="inline-flex items-center gap-2 bg-secondary px-2.5 py-[7px] font-mono text-[11px] leading-none tracking-wider text-primary uppercase"
    >
      <Icon
        v-if="block.icon"
        :name="block.icon"
        aria-hidden="true"
        class="h-[13px] w-auto max-w-5 shrink-0 text-primary"
      />
      <span v-editable-field="{ id: block.id, field: 'label' }">{{ block.label }}</span>
    </span>
  </span>
</template>
