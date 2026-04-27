<script setup lang="ts">
import type { B10cksNumberHighlights } from '~/b10cks/types'

const props = defineProps<{ block: B10cksNumberHighlights }>()
</script>

<template>
  <section
    v-editable="block"
    class="content-narrow grid gap-12"
  >
    <div>
      <p
        v-if="block.subheader"
        v-editable-field="{ id: block.id, field: 'subheader' }"
        class="mb-6 font-mono text-sm text-accent uppercase"
        :style="{ '--accent': `var(--${block.accent || 'primary'})` }"
      >
        {{ block.subheader }}
      </p>
      <h2
        v-if="block.header"
        v-editable-field="{ id: block.id, field: 'header' }"
        class="text-3xl font-bold text-balance text-primary"
      >
        {{ block.header }}
      </h2>
    </div>
    <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
      <B10cksComponent
        v-for="item in block.items"
        :key="item.id"
        :block="item"
      />
    </div>
    <Markdown
      v-if="block.content"
      v-editable-field="{ id: block.id, field: 'content' }"
      :content="block.content"
      class="prose max-w-prose"
    />
  </section>
</template>
