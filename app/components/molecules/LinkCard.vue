<script setup lang="ts">
import type { B10cksLinkCard } from '~/b10cks/types'

/**
 * A card leading to another page. Product cards (the ones with an icon) show their `visual` as a
 * drawn preview on top; text cards such as articles stay text, since a product view would not
 * depict them.
 */
const props = defineProps<{ card: B10cksLinkCard }>()

const visual = computed(() =>
  props.card.icon && props.card.visual && props.card.visual !== 'none'
    ? props.card.visual
    : undefined
)

const toLink = useB10cksLink()
const link = computed(() => toLink(props.card.link))
</script>

<template>
  <article
    v-editable="card"
    class="spotlight panel group/card flex h-full flex-col overflow-hidden transition-transform duration-500 ease-out hover:-translate-y-1"
  >
    <div
      v-if="visual"
      class="pointer-events-none border-b border-line bg-sunken/50"
    >
      <div
        class="origin-top scale-[0.98] transition-transform duration-700 ease-out group-hover/card:scale-100"
      >
        <VisualStage
          :visual="visual"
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
        <CardLink
          v-if="link"
          :to="link.to"
          :target="link.target"
          >{{ card.title }}</CardLink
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
        class="mt-auto size-4 self-end text-ink-faint transition-[translate,color] duration-300 ease-spring group-hover/card:translate-x-1 group-hover/card:text-ink"
      />
    </div>
  </article>
</template>
