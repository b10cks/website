<script setup lang="ts">
import type { B10cksBentoCard, B10cksBentoSection } from '~/b10cks/types'

/**
 * Two-tone heading over a grid of bento cards, each pairing a claim with a product fragment. The
 * heading is always set, so the CMS eyebrow stays hidden, as everywhere below the page heading.
 */
const props = defineProps<{ block: B10cksBentoSection }>()

const three = computed(() => props.block.columns !== '2')

const span = (card: B10cksBentoCard) =>
  ({
    single: '',
    wide: 'md:col-span-2',
    full: three.value ? 'md:col-span-2 lg:col-span-3' : 'md:col-span-2',
  })[card.span ?? 'single']
</script>

<template>
  <PageSection
    :id="block.anchor"
    v-editable="block"
  >
    <div
      v-reveal
      class="mb-12 flex flex-col items-start gap-5 md:mb-16"
    >
      <SplitTitle
        v-editable-field="{ id: block.id, field: 'title' }"
        :lead="block.title"
        :rest="block.titleRest"
        class="reveal-item"
      />
      <p
        v-if="block.lead"
        v-editable-field="{ id: block.id, field: 'lead' }"
        class="reveal-item max-w-[58ch] text-lead text-ink-soft"
        style="--i: 1"
      >
        {{ block.lead }}
      </p>
    </div>
    <ul
      v-reveal
      :class="['grid gap-3 md:grid-cols-2 lg:gap-4', three && 'lg:grid-cols-3']"
    >
      <li
        v-for="(card, i) in block.items"
        :key="card.id"
        :class="['reveal-item min-w-0', span(card)]"
        :style="{ '--i': i }"
      >
        <BentoCard :card="card" />
      </li>
    </ul>
  </PageSection>
</template>
