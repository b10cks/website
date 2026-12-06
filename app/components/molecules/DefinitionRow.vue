<script setup lang="ts">
/** A term beside its markdown definition, one row of a definition list. */
defineProps<{ blockId: string; term: string; definition?: string }>()
</script>

<template>
  <dl
    class="grid gap-2 border-b border-line py-5 sm:grid-cols-[minmax(160px,0.6fr)_1.4fr] sm:gap-8"
  >
    <dt
      v-editable-field="{ id: blockId, field: 'term' }"
      class="text-[0.9375rem] font-[520] text-ink"
    >
      {{ term }}
    </dt>
    <dd>
      <Markdown
        v-if="definition"
        v-editable-field="{ id: blockId, field: 'definition' }"
        :content="definition"
        class="text-[0.9375rem]! leading-relaxed"
      />
    </dd>
  </dl>
</template>
