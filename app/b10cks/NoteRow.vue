<script setup lang="ts">
import type { B10cksNoteRow } from './types'

defineProps<{ block: B10cksNoteRow }>()
</script>

<template>
  <div
    v-editable="block"
    :class="['block-grid md:grid-cols-[1.7fr_1fr]', block.top && 'mt-4']"
  >
    <div class="bg-card px-6 py-5">
      <p
        v-if="block.eyebrow"
        v-editable-field="{ id: block.id, field: 'eyebrow' }"
        class="eyebrow mb-3"
      >
        {{ block.eyebrow }}
      </p>
      <Markdown
        v-if="block.content"
        v-editable-field="{ id: block.id, field: 'content' }"
        :content="block.content"
        class="prose text-[15.5px] leading-[1.65] text-foreground"
      />
    </div>
    <div
      v-if="block.aside"
      class="flex items-start gap-3 bg-background px-6 py-5 text-sm leading-[1.6] text-muted-foreground"
    >
      <Icon
        v-if="block.asideIcon"
        :name="block.asideIcon"
        aria-hidden="true"
        class="size-[22px] shrink-0 text-accent"
      />
      <span v-editable-field="{ id: block.id, field: 'aside' }">{{ block.aside }}</span>
    </div>
  </div>
</template>
