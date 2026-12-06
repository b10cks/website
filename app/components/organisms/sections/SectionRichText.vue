<script setup lang="ts">
import type { B10cksItem } from '~/b10cks/types'

/**
 * Mirrors the `richText` block schema. The generated `B10cksRichText` collides with the
 * generator's built-in rich text document type of the same name, so it can't be used here.
 */
export interface RichTextBlock extends B10cksItem {
  block: 'richText'
  title?: string
  width?: 'narrow' | 'wide'
  content: string
}

defineProps<{ block: RichTextBlock }>()
</script>

<template>
  <PageSection
    v-editable="block"
    pad="md"
  >
    <div :class="['mx-auto', block.width === 'wide' ? 'max-w-5xl' : 'max-w-[70ch]']">
      <h2
        v-if="block.title"
        v-editable-field="{ id: block.id, field: 'title' }"
        class="mb-8 text-headline font-[540] text-ink"
      >
        {{ block.title }}
      </h2>
      <Markdown
        v-editable-field="{ id: block.id, field: 'content' }"
        :content="block.content"
      />
    </div>
  </PageSection>
</template>
