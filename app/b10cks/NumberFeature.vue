<script lang="ts" setup>
import type { B10cksNumberFeature } from '~/b10cks/types'

const buildLink = useB10cksLink()
const props = defineProps<{ block: B10cksNumberFeature }>()
</script>

<template>
  <div
    ref="containerEl"
    class="flex flex-col gap-4"
    v-editable="block"
    :style="{ '--accent': block.accent ? `var(--${block.accent})` : undefined }"
  >
    <div class="flex items-center gap-4">
      <span
        v-if="block.icon"
        class="rounded-sm bg-accent/20 p-1 text-accent"
      >
        <Icon :name="`lucide:${block.icon}`" />
      </span>
      <div class="flex items-start gap-2 text-6xl font-bold text-primary">
        <NumberTicker
          class="text-5xl"
          :value="block.number || 0"
        />
        <span class="text-lg">{{ block.unit }}</span>
      </div>
    </div>
    <Markdown
      v-if="block.content"
      v-editable-field="{ id: block.id, field: 'content' }"
      :content="block.content"
      class="prose max-w-prose"
    />
  </div>
</template>
