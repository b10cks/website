<script setup lang="ts">
import type { B10cksCardGrid } from '~/b10cks/types'

/** Cards leading to other pages, 2 to 4 per row. */
const props = defineProps<{ block: B10cksCardGrid }>()

const columns = computed(
  () =>
    ({
      '2': 'md:grid-cols-2',
      '3': 'md:grid-cols-2 lg:grid-cols-3',
      '4': 'sm:grid-cols-2 lg:grid-cols-4',
    })[props.block.columns ?? '3']
)
</script>

<template>
  <PageSection v-editable="block">
    <SectionIntro
      v-if="block.title || block.eyebrow"
      :block-id="block.id"
      :eyebrow="block.eyebrow"
      :title="block.title"
      :lead="block.lead"
      class="mb-12 md:mb-16"
    />
    <ul
      v-reveal
      :class="['grid gap-4', columns]"
    >
      <li
        v-for="(card, i) in block.items"
        :key="card.id"
        class="reveal-item"
        :style="{ '--i': i }"
      >
        <LinkCard :card="card" />
      </li>
    </ul>
  </PageSection>
</template>
