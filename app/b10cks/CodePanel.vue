<script setup lang="ts">
import type { B10cksCodePanel } from './types'
const props = defineProps<{ block: B10cksCodePanel }>()

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const TOKENS = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")([ \t]*:)?/g

const highlighted = computed(() => {
  const code = escape(props.block.code ?? '')
  if (props.block.language === 'plain') return code

  return code.replace(TOKENS, (match, comment, string, colon) => {
    if (comment) return `<span class="text-muted-foreground">${comment}</span>`
    const ink = colon ? 'text-primary' : 'text-[var(--accent-1)]'
    return `<span class="${ink}">${string}</span>${colon ?? ''}`
  })
})

const { elRef, isVisible } = useOnceVisible()
</script>

<template>
  <div
    ref="elRef"
    v-editable="block"
    class="fx-group fx-item flex h-full min-w-0 flex-col border border-border bg-card"
    :data-visible="isVisible"
  >
    <p
      v-if="block.heading"
      v-editable-field="{ id: block.id, field: 'heading' }"
      class="flex items-center justify-between gap-4 border-b border-border px-5 py-4 font-mono text-[10px] leading-[1.6] tracking-[0.04em] text-muted-foreground uppercase"
    >
      {{ block.heading }}
      <span
        aria-hidden="true"
        class="flex shrink-0 gap-1.5 opacity-60"
      >
        <i
          v-for="light in 3"
          :key="light"
          class="size-[5px] bg-current"
        />
      </span>
    </p>

    <!-- eslint-disable-next-line vue/no-v-html -- escaped above; only our own spans are injected -->
    <pre
      class="my-auto overflow-x-auto px-5 py-7 font-mono text-xs leading-[2] text-foreground"
      :aria-label="block.caption || undefined"
    ><code v-html="highlighted" /></pre>

    <ul
      v-if="block.chips?.length"
      class="flex flex-wrap gap-x-4 gap-y-2.5 border-t border-border px-5 py-4 font-mono text-[10px] leading-[1.5] text-muted-foreground"
    >
      <li
        v-for="chip in block.chips"
        :key="chip.id"
        v-editable="chip"
        class="flex items-center gap-1.5"
      >
        <Icon
          v-if="chip.icon"
          :name="chip.icon"
          aria-hidden="true"
          class="h-3.5 w-auto max-w-4 text-primary"
        />
        {{ chip.label }}
      </li>
    </ul>
  </div>
</template>
