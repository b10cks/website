<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksChangelogOverview, B10cksPage } from '~/b10cks/types'

const props = defineProps<{ block: B10cksChangelogOverview }>()

const content = inject<Ref<IBContent<B10cksPage> | null>>('content', ref(null))
const { entries } = await useChangelogEntries()
const { categories } = await useCategories('changelog-categories')
const headingLevel = computed(() =>
  content.value?.content.body?.[0]?.id === props.block.id ? 'h1' : 'h2'
)

useHead({
  link: [
    {
      rel: 'alternate',
      type: 'application/rss+xml',
      title: 'b10cks Changelog',
      href: '/changelog.xml',
    },
  ],
})
</script>

<template>
  <LazySectionChangelogList
    :block="block"
    :entries="entries ?? []"
    :categories="categories"
    :heading-level="headingLevel"
    hydrate-on-visible
  />
</template>
