<script setup lang="ts">
import type { B10cksCardGrid, B10cksLinkCard } from '~/b10cks/types'

/** Cards leading to other pages; cards with a visual get a drawn preview on top. */
const props = defineProps<{ block: B10cksCardGrid }>()

const toLink = useB10cksLink()
const columns = computed(
  () =>
    ({
      '2': 'md:grid-cols-2',
      '3': 'md:grid-cols-2 lg:grid-cols-3',
      '4': 'sm:grid-cols-2 lg:grid-cols-4',
    })[props.block.columns ?? '3']
)

function linkOf(card: B10cksLinkCard) {
  return toLink(card.link)
}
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
        v-editable="card"
        v-spotlight
        class="spotlight panel reveal-item group/card flex flex-col overflow-hidden transition-transform duration-500 ease-out hover:-translate-y-1"
        :style="{ '--i': i }"
      >
        <div
          v-if="card.visual && card.visual !== 'none'"
          class="pointer-events-none border-b border-line bg-sunken/50"
        >
          <div
            class="origin-top scale-[0.98] transition-transform duration-700 ease-out group-hover/card:scale-100"
          >
            <VisualStage
              :visual="card.visual"
              :framed="false"
            />
          </div>
        </div>
        <div class="flex flex-1 flex-col gap-2.5 p-6 md:p-7">
          <span
            v-if="card.icon || card.eyebrow"
            class="mb-2 flex items-center gap-2 text-sm text-ink-mute"
          >
            <Icon
              v-if="card.icon"
              :name="iconName(card.icon)"
              class="size-4 text-brand-bright"
            />
            {{ card.eyebrow }}
          </span>
          <h3 class="text-[1.1875rem] font-[540] tracking-[-0.02em] text-ink">
            <NuxtLink
              v-if="linkOf(card)"
              :to="linkOf(card)!.to"
              :target="linkOf(card)!.target"
              class="after:absolute after:inset-0 after:z-2 focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-brand"
              >{{ card.title }}</NuxtLink
            >
            <template v-else>{{ card.title }}</template>
          </h3>
          <p
            v-if="card.body"
            class="text-[0.9375rem] leading-relaxed text-ink-mute"
          >
            {{ card.body }}
          </p>
          <Icon
            name="lucide:arrow-right"
            class="mt-auto size-4 self-end text-ink-faint transition-all duration-300 ease-spring group-hover/card:translate-x-1 group-hover/card:text-ink"
          />
        </div>
      </li>
    </ul>
  </PageSection>
</template>
