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
    const ink = colon ? 'text-accent' : 'text-[var(--accent-2)]'
    return `<span class="${ink}">${string}</span>${colon ?? ''}`
  })
})

const { elRef, isVisible } = useOnceVisible()
</script>

<template>
  <div
    ref="elRef"
    v-editable="block"
    class="wash-card fx-group fx-item flex h-full min-w-0 flex-col justify-center border border-border-strong bg-card px-[clamp(28px,3.5vw,52px)] py-12 md:border-0 md:border-l"
    :data-visible="isVisible"
  >
    <p
      v-if="block.heading"
      v-editable-field="{ id: block.id, field: 'heading' }"
      class="flex items-center justify-between gap-4 border-b border-border pb-5 font-mono text-[11px] tracking-wider text-foreground uppercase"
    >
      {{ block.heading }}
      <span
        aria-hidden="true"
        class="flex shrink-0 gap-1.5"
      >
        <i
          v-for="light in 3"
          :key="light"
          class="size-[5px] border border-muted-foreground"
        />
      </span>
    </p>

    <!-- eslint-disable-next-line vue/no-v-html -- escaped above; only our own spans are injected -->
    <pre
      class="my-8 overflow-x-auto font-mono text-xs leading-[2.1] text-primary xl:text-sm"
      :aria-label="block.caption || undefined"
    ><code v-html="highlighted" /></pre>

    <ul
      v-if="block.chips?.length"
      class="flex flex-wrap gap-x-6 gap-y-5 border-t border-border pt-7 font-mono text-xs text-foreground sm:text-[13px]"
    >
      <li
        v-for="chip in block.chips"
        :key="chip.id"
        v-editable="chip"
      >
        {{ chip.label }}
      </li>
    </ul>
  </div>
</template>
