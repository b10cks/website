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
    class="fx-group grid gap-12 xl:gap-16"
    :data-visible="isVisible"
  >
    <div
      v-if="block.subheader || block.header || block.intro"
      class="rail-pad grid gap-7 xl:grid-cols-[1.2fr_1fr] xl:items-end xl:gap-12"
    >
      <div>
        <p
          v-if="block.subheader"
          v-editable-field="{ id: block.id, field: 'subheader' }"
          :class="[block.eyebrowStyle === 'accent' ? 'eyebrow-accent' : 'eyebrow', 'fx-item mb-7']"
        >
          {{ block.subheader }}
        </p>
        <component
          :is="isFirst ? 'h1' : 'h2'"
          v-if="block.header"
          v-editable-field="{ id: block.id, field: 'header' }"
          class="fx-item text-[clamp(30px,3.8vw,54px)] leading-[1.09] font-medium tracking-[-0.045em] text-balance whitespace-pre-line text-primary"
          style="--fx-i: 1"
          >{{ block.header }}</component
        >
      </div>
      <p
        v-if="block.intro"
        v-editable-field="{ id: block.id, field: 'intro' }"
        class="fx-item max-w-[35rem] text-[17px] leading-[1.8] text-foreground xl:max-w-[360px] xl:justify-self-end"
        style="--fx-i: 2"
      >
        {{ block.intro }}
      </p>
    </div>

    <div :class="['block-grid', gridClass]">
      <FeatureCard
        v-for="(item, index) in block.items ?? []"
        :key="item.id"
        :block="item"
        class="fx-item fx-fade"
        :style="{ '--fx-i': index + 3 }"
      />
    </div>
  </section>
</template>
