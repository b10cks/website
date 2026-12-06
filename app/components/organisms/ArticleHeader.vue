<script setup lang="ts">
import type { B10cksAsset } from '~/b10cks/types'

/**
 * Opens a blog post or changelog entry: back link, date with extra meta from the `meta` slot,
 * title, teaser and an optional cover image, which is the page's LCP element when present.
 */
defineProps<{
  blockId: string
  back: { to: string; label: string }
  date: string
  title: string
  teaser: string
  image?: B10cksAsset
}>()

const formatDate = useIntlDateFormat({ dateStyle: 'long' })
</script>

<template>
  <PageSection
    as="header"
    :seam="false"
    pad="sm"
  >
    <div class="flex max-w-[52rem] flex-col items-start gap-6">
      <UiArrowLink :to="back.to">{{ back.label }}</UiArrowLink>
      <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-mute">
        <time :datetime="date">{{ formatDate(date) }}</time>
        <slot name="meta" />
      </div>
      <h1
        v-editable-field="{ id: blockId, field: 'title' }"
        class="text-title text-balance text-ink"
      >
        {{ title }}
      </h1>
      <p
        v-editable-field="{ id: blockId, field: 'teaser' }"
        class="max-w-[58ch] text-lead text-ink-soft"
      >
        {{ teaser }}
      </p>
    </div>
  </PageSection>
  <PageSection
    v-if="image?.full_path"
    as="div"
    :seam="false"
    pad="none"
  >
    <NuxtImg
      :src="image.full_path"
      :alt="image.data?.alt || ''"
      :width="image.metadata?.width"
      :height="image.metadata?.height"
      sizes="xs:100vw xl:1296px"
      loading="eager"
      fetchpriority="high"
      preload
      class="w-full rounded-sm border border-line-strong object-cover"
    />
  </PageSection>
</template>
