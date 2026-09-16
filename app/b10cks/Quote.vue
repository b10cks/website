<script setup lang="ts">
import type { B10cksQuote } from './types/generated'

const props = defineProps<{
  block: B10cksQuote
}>()
</script>
<template>
  <div
    class="grid gap-8"
    v-editable="block"
  >
    <div class="clear-both">
      <OverdrawnBorder
        v-if="block.asset"
        v-editable-field="{ id: block.id, field: 'asset' }"
        class="float-left mr-4 mb-2 size-16 rounded"
      >
        <Media :block="{ id: block.id, media: block.asset }" />
      </OverdrawnBorder>
      <blockquote
        v-editable-field="{ id: block.id, field: 'content' }"
        class="text-3xl font-semibold text-primary"
      >
        “{{ block.content }}”
      </blockquote>
    </div>
    <div class="flex items-center gap-8">
      <template v-if="block.logo">
        <img
          v-editable-field="{ id: block.id, field: 'logo' }"
          :src="`${block.logo.url}`"
          :alt="block.logo.data?.alt"
          class="h-10 w-auto object-cover"
        />
        <div class="h-12 w-px bg-border-strong" />
      </template>
      <div class="font-mono uppercase">
        <h3
          class="text-primary"
          v-editable-field="{ id: block.id, field: 'header' }"
        >
          {{ block.header }}
        </h3>
        <p v-editable-field="{ id: block.id, field: 'subheader' }">{{ block.subheader }}</p>
      </div>
    </div>
  </div>
</template>
