<script setup lang="ts">
import type { B10cksItem } from '~/b10cks/types'

interface B10cksCtaBand extends B10cksItem {
  header: string
  intro?: string
  actions?: B10cksItem[]
  pattern?: 'grid' | 'cross'
  accent?: 'primary' | 'secondary' | 'accent-1' | 'accent-2' | 'accent-3' | 'accent-4' | 'muted'
}

defineProps<{ block: B10cksCtaBand }>()

const { elRef, isVisible } = useOnceVisible()
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    class="fx-group content-full-width relative isolate overflow-hidden py-28 lg:py-40"
    :data-visible="isVisible"
    :style="block.accent ? { '--accent': `var(--${block.accent})` } : undefined"
  >
    <div
      aria-hidden="true"
      class="content-grid absolute inset-0 -z-10"
    >
      <div class="bg-stripes mask-radial pattern-drift bg-lg col-[content] h-full" />
    </div>
    <div class="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
      <h2
        v-editable-field="{ id: block.id, field: 'header' }"
        class="fx-item text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance text-primary lg:text-6xl"
      >
        {{ block.header }}
      </h2>
      <p
        v-if="block.intro"
        v-editable-field="{ id: block.id, field: 'intro' }"
        class="fx-item max-w-prose text-lg text-muted-foreground"
        style="--fx-i: 1"
      >
        {{ block.intro }}
      </p>
      <div
        v-if="block.actions?.length"
        v-editable-field="{ id: block.id, field: 'actions' }"
        class="fx-item mt-4 flex flex-wrap items-center justify-center gap-4"
        style="--fx-i: 2"
      >
        <B10cksComponent
          v-for="action in block.actions"
          :key="action.id"
          :block="action"
        />
      </div>
    </div>
  </section>
</template>
