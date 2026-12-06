<script setup lang="ts">
import type { B10cksMenuitem } from '~/b10cks/types'

/** A mega menu entry: icon tile, label with an optional badge, and a short description. */
const props = defineProps<{ entry: B10cksMenuitem }>()

const toLink = useB10cksLink()
const link = computed(() => toLink(props.entry.link))
</script>

<template>
  <NuxtLink
    v-if="link"
    :to="link.to"
    :target="link.target"
    class="group/entry flex gap-3.5 rounded-md p-3 transition-colors duration-200 hover:bg-raised focus-visible:bg-raised"
  >
    <span
      v-if="entry.icon"
      class="grid size-9 shrink-0 place-items-center rounded-sm border border-line-strong bg-raised-2 text-ink-soft transition-colors duration-300 group-hover/entry:border-brand/50 group-hover/entry:text-brand-bright"
    >
      <Icon
        :name="iconName(entry.icon)"
        class="size-4"
      />
    </span>
    <span class="flex flex-col gap-0.5">
      <span class="flex items-center gap-2 text-[0.9375rem] font-[520] text-ink">
        {{ entry.label }}
        <UiBadge
          v-if="entry.badge"
          tone="brand"
          >{{ entry.badge }}</UiBadge
        >
      </span>
      <span
        v-if="entry.description"
        class="text-sm leading-snug text-ink-mute"
        >{{ entry.description }}</span
      >
    </span>
  </NuxtLink>
</template>
