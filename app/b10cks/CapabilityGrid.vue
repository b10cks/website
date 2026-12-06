<script setup lang="ts">
import type { B10cksCapabilityGrid } from '~/b10cks/types'

/** Intro above a hairline grid of feature cells that touch the frame rails. */
const props = defineProps<{ block: B10cksCapabilityGrid }>()

const columns = computed(
  () =>
    ({
      '2': 'sm:grid-cols-2',
      '3': 'sm:grid-cols-2 lg:grid-cols-3',
      '4': 'sm:grid-cols-2 lg:grid-cols-4',
    })[props.block.columns ?? '3']
)
</script>

<template>
  <PageSection
    v-editable="block"
    pad="none"
    :inset="false"
  >
    <div
      v-if="block.title || block.eyebrow"
      class="px-[clamp(20px,4vw,56px)] pt-20 pb-12 md:pt-32 md:pb-16"
    >
      <SectionIntro
        :block-id="block.id"
        :eyebrow="block.eyebrow"
        :title="block.title"
        :lead="block.lead"
      />
    </div>
    <ul
      v-reveal
      :class="['grid overflow-hidden border-t border-line', columns]"
    >
      <li
        v-for="(item, i) in block.items"
        :key="item.id"
        v-spotlight
        class="spotlight reveal-item p-[clamp(24px,3vw,40px)] shadow-[1px_1px_0_0_var(--color-line)]"
        :style="{ '--i': i }"
      >
        <FeatureCell :item="item" />
      </li>
    </ul>
  </PageSection>
</template>
