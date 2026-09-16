<script setup lang="ts">
import type { B10cksOfferCard } from './types'

defineProps<{ block: B10cksOfferCard }>()

const { elRef, isVisible } = useOnceVisible()
</script>

<template>
  <div
    ref="elRef"
    v-editable="block"
    class="fx-group wash-paper border border-border-strong bg-card p-6 lg:p-8"
    :data-visible="isVisible"
  >
    <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
      <div class="max-w-[62ch]">
        <p
          v-if="block.eyebrow"
          v-editable-field="{ id: block.id, field: 'eyebrow' }"
          class="eyebrow fx-item"
        >
          {{ block.eyebrow }}
        </p>
        <h3
          v-if="block.header"
          v-editable-field="{ id: block.id, field: 'header' }"
          class="fx-item mt-2.5 text-[22px] leading-[1.25] font-medium tracking-[-0.02em] text-balance text-primary"
          style="--fx-i: 1"
        >
          {{ block.header }}
        </h3>
        <Markdown
          v-if="block.bodytext"
          v-editable-field="{ id: block.id, field: 'bodytext' }"
          :content="block.bodytext"
          class="prose fx-item mt-3.5 text-[15.5px] leading-[1.65] text-pretty text-foreground"
          style="--fx-i: 2"
        />
      </div>
      <div
        v-if="block.actions?.length"
        class="fx-item flex shrink-0 flex-wrap gap-3"
        style="--fx-i: 3"
      >
        <B10cksComponent
          v-for="action in block.actions"
          :key="action.id"
          :block="action"
        />
      </div>
    </div>

    <dl
      v-if="block.facts?.length"
      class="block-grid fx-item mt-6 grid-cols-2 lg:grid-cols-4"
      style="--fx-i: 4"
    >
      <div
        v-for="fact in block.facts"
        :key="fact.id"
        v-editable="fact"
        class="bg-background p-4"
      >
        <dt
          v-editable-field="{ id: fact.id, field: 'term' }"
          class="text-xs text-muted-foreground"
        >
          {{ fact.term }}
        </dt>
        <Markdown
          v-if="fact.definition"
          v-editable-field="{ id: fact.id, field: 'definition' }"
          :content="fact.definition"
          class="prose mt-1.5 text-[21px] leading-tight font-medium tracking-[-0.02em] text-primary [&_em]:text-xs [&_em]:font-normal [&_em]:text-muted-foreground [&_em]:not-italic"
        />
      </div>
    </dl>

    <p
      v-if="block.note"
      v-editable-field="{ id: block.id, field: 'note' }"
      class="fx-item mt-3.5 text-[12.5px] leading-[1.6] text-muted-foreground"
      style="--fx-i: 5"
    >
      {{ block.note }}
    </p>
  </div>
</template>
