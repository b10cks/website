<script lang="ts" setup>
import type { B10cksNumberFeature } from '~/b10cks/types'

const buildLink = useB10cksLink()
const props = defineProps<{ block: B10cksNumberFeature }>()
</script>

<template>
  <div
    class="flex flex-col gap-4"
    v-editable="block"
    :style="{ '--accent': block.accent ? `var(--${block.accent})` : undefined }"
  >
    <div class="flex items-center gap-2">
      <span
        v-if="block.icon"
        class="rounded-sm bg-accent/20 p-0.5 text-accent"
      >
        <Icon :name="`lucide:${block.icon}`" />
      </span>
      <span
        class="text-4xl font-bold text-primary"
        v-editable-field="{ id: block.id, field: 'number' }"
      >
        {{ block.number }}{{ block.unit }}
      </span>
    </div>
    <Markdown
      v-if="block.content"
      v-editable-field="{ id: block.id, field: 'content' }"
      :content="block.content"
      class="prose max-w-prose"
    />
  </div>
</template>
