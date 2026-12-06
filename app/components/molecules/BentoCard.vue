<script setup lang="ts">
import type { B10cksBentoCard } from '~/b10cks/types'

/**
 * A bold claim, one sentence and a product fragment. Wide and full cards set the fragment beside
 * the text on large screens; everything stacks on narrow ones. A link makes the whole card
 * clickable.
 */
const props = defineProps<{ card: B10cksBentoCard }>()

const toLink = useB10cksLink()
const link = computed(() => toLink(props.card.link))
const fragment = computed(() => props.card.fragment?.[0])
const wide = computed(() => props.card.span === 'wide' || props.card.span === 'full')
</script>

<template>
  <article
    v-editable="card"
    :class="[
      'spotlight group/card relative flex h-full flex-col gap-8 overflow-hidden rounded-lg border border-line bg-raised/50 p-5 md:p-7',
      wide && 'lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-10',
    ]"
  >
    <div class="flex flex-col gap-2.5">
      <h3
        v-editable-field="{ id: card.id, field: 'claim' }"
        class="text-[1.125rem] leading-snug font-[540] tracking-[-0.012em] text-ink"
      >
        <CardLink
          v-if="link"
          :to="link.to"
          :target="link.target"
          >{{ card.claim }}</CardLink
        >
        <template v-else>{{ card.claim }}</template>
      </h3>
      <p
        v-if="card.text"
        v-editable-field="{ id: card.id, field: 'text' }"
        class="max-w-[46ch] text-[0.9375rem] leading-relaxed text-ink-mute"
      >
        {{ card.text }}
      </p>
      <span
        v-if="link && card.linkLabel"
        class="mt-1 inline-flex items-center gap-1.5 text-sm font-[520] text-ink-soft transition-colors duration-300 group-hover/card:text-brand-bright"
      >
        {{ card.linkLabel }}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          aria-hidden="true"
          class="size-3.5 transition-transform duration-300 ease-spring group-hover/card:translate-x-0.5"
        >
          <path d="M3 8h10m-4-4 4 4-4 4" />
        </svg>
      </span>
    </div>
    <FragmentStage
      v-if="fragment"
      :fragment="fragment"
      :class="[!wide && 'mt-auto']"
    />
  </article>
</template>
