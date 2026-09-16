<script setup lang="ts">
import type { B10cksStoryGrid } from './types'

defineProps<{ block: B10cksStoryGrid; isFirst?: boolean }>()

const { elRef, isVisible } = useOnceVisible()
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    class="fx-group grid gap-10 xl:gap-12"
    :data-visible="isVisible"
  >
    <div
      v-if="block.subheader || block.header || block.intro"
      class="grid gap-6 xl:grid-cols-[0.9fr_1.1fr] xl:items-end xl:gap-12"
    >
      <div>
        <p
          v-if="block.subheader"
          v-editable-field="{ id: block.id, field: 'subheader' }"
          class="eyebrow fx-item mb-3.5"
        >
          {{ block.subheader }}
        </p>
        <component
          :is="isFirst ? 'h1' : 'h2'"
          v-if="block.header"
          v-editable-field="{ id: block.id, field: 'header' }"
          class="fx-item text-[clamp(30px,3.75vw,48px)] leading-[1.08] font-medium tracking-[-0.04em] text-balance whitespace-pre-line text-primary"
          style="--fx-i: 1"
          >{{ block.header }}</component
        >
      </div>
      <p
        v-if="block.intro"
        v-editable-field="{ id: block.id, field: 'intro' }"
        class="fx-item max-w-[62ch] text-[17px] leading-[1.7] text-pretty text-foreground xl:pb-1.5"
        style="--fx-i: 2"
      >
        {{ block.intro }}
      </p>
    </div>

    <div
      class="block-grid fx-item md:grid-cols-2"
      style="--fx-i: 3"
    >
      <Story
        v-for="item in block.items ?? []"
        :key="item.id"
        :block="item"
      />
    </div>
  </section>
</template>
