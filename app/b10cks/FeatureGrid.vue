<script setup lang="ts">
import type { B10cksFeatureGrid } from './types'
const props = defineProps<{ block: B10cksFeatureGrid; isFirst?: boolean }>()

const { elRef, isVisible } = useOnceVisible()

const gridClass = computed(
  () =>
    ({ 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 xl:grid-cols-3' })[props.block.cols ?? '3'] ??
    'sm:grid-cols-2 xl:grid-cols-3'
)
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    class="fx-group grid gap-12"
    :data-visible="isVisible"
  >
    <div
      v-if="block.subheader || block.header || block.intro"
      class="grid gap-6 xl:grid-cols-[1.2fr_0.8fr] xl:items-end xl:gap-12"
    >
      <div>
        <p
          v-if="block.subheader"
          v-editable-field="{ id: block.id, field: 'subheader' }"
          :class="[
            block.eyebrowStyle === 'accent' ? 'eyebrow-accent' : 'eyebrow',
            'fx-item mb-3.5',
          ]"
        >
          {{ block.subheader }}
        </p>
        <component
          :is="isFirst ? 'h1' : 'h2'"
          v-if="block.header"
          v-editable-field="{ id: block.id, field: 'header' }"
          class="fx-item text-[clamp(32px,3.75vw,48px)] leading-[1.08] font-medium tracking-[-0.035em] text-balance whitespace-pre-line text-primary"
          style="--fx-i: 1"
          >{{ block.header }}</component
        >
      </div>
      <p
        v-if="block.intro"
        v-editable-field="{ id: block.id, field: 'intro' }"
        class="fx-item max-w-[62ch] text-[clamp(16px,1.3vw,19px)] leading-[1.6] text-pretty text-foreground xl:pb-1.5"
        style="--fx-i: 2"
      >
        {{ block.intro }}
      </p>
    </div>

    <div
      :class="['block-grid fx-item', gridClass]"
      style="--fx-i: 3"
    >
      <FeatureCard
        v-for="item in block.items ?? []"
        :key="item.id"
        :block="item"
      />
    </div>
  </section>
</template>
