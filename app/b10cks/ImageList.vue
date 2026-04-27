<script setup lang="ts">
import type { B10cksImageList } from '@/b10cks/types'

const props = defineProps<{
  block: B10cksImageList
}>()
</script>

<template>
  <div
    v-editable="block"
    class="space-y-6"
  >
    <h2
      v-if="block.header"
      v-editable-field="{ id: block.id, field: 'header' }"
      class="border-b border-muted pb-6 font-mono text-sm tracking-wider text-muted-foreground uppercase"
    >
      {{ block.header }}
    </h2>
    <div
      v-if="block.images"
      class="flex gap-2"
    >
      <img
        v-for="image in block.images"
        :src="image.url"
        :alt="image.data?.alt"
        class="h-10"
      />
    </div>
    <Markdown
      v-if="block.content"
      v-editable-field="{ id: block.id, field: 'content' }"
      :content="block.content"
    />
  </div>
</template>
