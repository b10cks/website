<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksChangelogEntry } from '~/b10cks/types'

/** A changelog entry as a card: date, first category, title and teaser. */
defineProps<{ entry: IBContent<B10cksChangelogEntry>; category?: string }>()

const toContent = useContentPath()
const formatDate = useIntlDateFormat({ dateStyle: 'medium' })
</script>

<template>
  <article class="spotlight panel group/entry flex h-full flex-col gap-4 p-6">
    <p class="flex items-center gap-3 text-sm text-ink-mute">
      <time :datetime="entry.content.date">{{ formatDate(entry.content.date) }}</time>
      <template v-if="category">
        <span
          aria-hidden="true"
          class="text-ink-faint"
          >·</span
        >
        <span>{{ category }}</span>
      </template>
    </p>
    <h3 class="text-[1.125rem] leading-snug font-[540] tracking-[-0.015em] text-ink">
      <CardLink :to="toContent(entry.full_slug)">{{ entry.content.title }}</CardLink>
    </h3>
    <p class="line-clamp-3 text-[0.9375rem] leading-relaxed text-ink-mute">
      {{ entry.content.teaser }}
    </p>
    <Icon
      name="lucide:arrow-right"
      class="mt-auto size-4 self-end text-ink-faint transition-[translate,color] duration-300 ease-spring group-hover/entry:translate-x-1 group-hover/entry:text-ink"
    />
  </article>
</template>
