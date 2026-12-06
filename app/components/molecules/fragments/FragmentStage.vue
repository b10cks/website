<script setup lang="ts">
import type { B10cksBentoCard } from '~/b10cks/types'

type Fragment = NonNullable<B10cksBentoCard['fragment']>[number]

/**
 * Picks the component for a bento fragment. Each is its own chunk and never hydrates: the
 * typing, scrolling and filling motion runs on `v-reveal` and CSS against the server markup.
 */
defineProps<{ fragment: Fragment }>()
</script>

<template>
  <div v-editable="fragment">
    <LazyFragmentLogTail
      v-if="fragment.block === 'fragmentLogTail'"
      :block="fragment"
      hydrate-never
    />
    <LazyFragmentTerminal
      v-else-if="fragment.block === 'fragmentTerminal'"
      :block="fragment"
      hydrate-never
    />
    <LazyFragmentChecklist
      v-else-if="fragment.block === 'fragmentChecklist'"
      :block="fragment"
      hydrate-never
    />
    <LazyFragmentMeters
      v-else-if="fragment.block === 'fragmentMeters'"
      :block="fragment"
      hydrate-never
    />
    <LazyFragmentPrComment
      v-else-if="fragment.block === 'fragmentPrComment'"
      :block="fragment"
      hydrate-never
    />
    <LazyFragmentLocalePicker
      v-else-if="fragment.block === 'fragmentLocalePicker'"
      :block="fragment"
      hydrate-never
    />
    <LazyFragmentSchema
      v-else-if="fragment.block === 'fragmentSchema'"
      :block="fragment"
      hydrate-never
    />
    <VisualStage
      v-else-if="fragment.block === 'fragmentVisual'"
      :visual="fragment.visual"
    />
  </div>
</template>
