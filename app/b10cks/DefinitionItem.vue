<script setup lang="ts">
import type { B10cksDefinitionItem } from '~/b10cks/types'

defineProps<{ block: B10cksDefinitionItem }>()
</script>

<template>
  <dl
    v-editable="block"
    class="grid gap-2 border-b border-line py-5 sm:grid-cols-[minmax(160px,0.6fr)_1.4fr] sm:gap-8"
  >
    <dt
      v-editable-field="{ id: block.id, field: 'term' }"
      class="text-[0.9375rem] font-[520] text-ink"
    >
      {{ block.term }}
    </dt>
    <dd>
      <Markdown
        v-if="block.definition"
        v-editable-field="{ id: block.id, field: 'definition' }"
        :content="block.definition"
        class="text-[0.9375rem]! leading-relaxed"
      />
    </dd>
  </dl>
</template>
