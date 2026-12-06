<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksChangelogEntry, B10cksUpdatesFeed } from '~/b10cks/types'

/** The latest changelog entries as cards, with a link to the full changelog. */
const props = defineProps<{
  block: B10cksUpdatesFeed
  items: Array<{ entry: IBContent<B10cksChangelogEntry>; category?: string }>
}>()

const toLink = useB10cksLink()
const link = computed(() => toLink(props.block.link))
</script>

<template>
  <PageSection v-editable="block">
    <div class="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
      <SectionIntro
        :block-id="block.id"
        :eyebrow="block.eyebrow"
        :title="block.title"
      />
      <UiArrowLink
        v-if="link && block.linkLabel"
        :to="link.to"
      >
        {{ block.linkLabel }}
      </UiArrowLink>
    </div>
    <ol
      v-reveal
      class="grid gap-4 md:grid-cols-3"
    >
      <li
        v-for="({ entry, category }, i) in items"
        :key="entry.id"
        class="reveal-item"
        :style="{ '--i': i }"
      >
        <UpdateCard
          :entry="entry"
          :category="category"
        />
      </li>
    </ol>
  </PageSection>
</template>
