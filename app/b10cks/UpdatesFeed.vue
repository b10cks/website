<script setup lang="ts">
import type { B10cksUpdatesFeed } from '~/b10cks/types'

const props = defineProps<{ block: B10cksUpdatesFeed }>()

const { entries } = await useChangelogEntries()
const { resolve } = await useCategories('changelog-categories')
const items = computed(() =>
  (entries.value ?? []).slice(0, props.block.limit ?? 3).map((entry) => ({
    entry,
    category: resolve(entry.content.categories)[0]?.label,
  }))
)
</script>

<template>
  <LazySectionUpdatesFeed
    :block="block"
    :items="items"
    hydrate-on-visible
  />
</template>
