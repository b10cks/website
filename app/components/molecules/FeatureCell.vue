<script setup lang="ts">
import type { B10cksFeatureItem } from '~/b10cks/types'

/** Icon, title, text and optional link. The whole cell is clickable when it links somewhere. */
const props = withDefaults(defineProps<{ item: B10cksFeatureItem; compact?: boolean }>(), {
  compact: false,
})

const toLink = useB10cksLink()
const link = computed(() => toLink(props.item.link))
</script>

<template>
  <div
    v-editable="item"
    :class="['group/cell relative flex flex-col', compact ? 'gap-2' : 'gap-3']"
  >
    <span
      v-if="item.icon"
      :class="[
        'grid place-items-center rounded-sm border border-line-strong bg-raised-2 text-ink transition-[border-color,color,transform] duration-500 ease-spring group-hover/cell:-translate-y-0.5 group-hover/cell:border-brand/50 group-hover/cell:text-brand-bright',
        compact ? 'mb-1 size-8' : 'mb-3 size-10',
      ]"
    >
      <Icon
        :name="iconName(item.icon)"
        :class="compact ? 'size-4' : 'size-[18px]'"
      />
    </span>
    <h3
      v-editable-field="{ id: item.id, field: 'title' }"
      class="text-[1.0625rem] leading-snug font-[540] tracking-[-0.01em] text-ink"
    >
      <NuxtLink
        v-if="link"
        :to="link.to"
        :target="link.target"
        class="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-sm focus-visible:after:outline-2 focus-visible:after:outline-brand"
        >{{ item.title }}</NuxtLink
      >
      <template v-else>{{ item.title }}</template>
    </h3>
    <p
      v-if="item.body"
      v-editable-field="{ id: item.id, field: 'body' }"
      class="text-[0.9375rem] leading-relaxed text-ink-mute"
    >
      {{ item.body }}
    </p>
    <span
      v-if="link && item.linkLabel"
      class="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-[520] text-ink-soft transition-colors duration-300 group-hover/cell:text-brand-bright"
    >
      {{ item.linkLabel }}
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        aria-hidden="true"
        class="size-3.5 transition-transform duration-300 ease-spring group-hover/cell:translate-x-0.5"
      >
        <path d="M3 8h10m-4-4 4 4-4 4" />
      </svg>
    </span>
  </div>
</template>
