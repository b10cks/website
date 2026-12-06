<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksChangelogEntry, B10cksConfig } from '~/b10cks/types'

const props = defineProps<{ block: B10cksChangelogEntry; content: IBContent }>()
defineOptions({
  inheritAttrs: false,
})

const { locale } = useI18n()
const { useB10cksConfig } = useB10cksApi()
const { config } = await useB10cksConfig<B10cksConfig>()

const { t } = await useB10cksTranslations()
const { categoryLabel, categoryAccent } = await useChangelogCategories()
const { entries } = await useChangelogEntries()

const formatDate = useIntlDateFormat({ dateStyle: 'long' })

useB10cksSeo({
  block: computed(() => props.block),
  content: computed(() => props.content),
  metaPath: () => ({
    ...props.block.meta,
    title: props.block.meta?.title || props.block.title,
    description: props.block.meta?.description || props.block.teaser,
    ogImage: props.block.meta?.ogImage || props.block.image || config.value?.ogImage,
  }),
  defaultOgImage: config.value?.ogImage,
})

useSchemaOrg([
  defineArticle({
    headline: props.block.title,
    description: props.block.teaser,
    datePublished: props.block.date,
    dateModified: props.content.updated_at,
    image: props.block.image?.url,
  }),
])

const backPath = computed(() => {
  const parentSlug = props.content.full_slug.split('/').slice(0, -1).join('/')
  return contentPath(locale.value, parentSlug)
})
const entryIndex = computed(() =>
  (entries.value ?? []).findIndex((entry) => entry.id === props.content.id)
)
const olderEntry = computed(() =>
  entryIndex.value >= 0 ? entries.value?.[entryIndex.value + 1] : undefined
)
const newerEntry = computed(() =>
  entryIndex.value > 0 ? entries.value?.[entryIndex.value - 1] : undefined
)

function entryPath(entry: IBContent<B10cksChangelogEntry>) {
  return contentPath(locale.value, entry.full_slug)
}
</script>

<template>
  <main v-editable="block">
    <PageSection
      as="header"
      :seam="false"
      pad="sm"
    >
      <div class="flex max-w-[52rem] flex-col items-start gap-6">
        <UiArrowLink :to="backPath">{{ t('changelog.back', 'Back to changelog') }}</UiArrowLink>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-mute">
          <time :datetime="block.date">{{ formatDate(block.date) }}</time>
          <UiBadge v-if="block.version">
            <span v-editable-field="{ id: block.id, field: 'version' }">{{ block.version }}</span>
          </UiBadge>
          <ul
            v-if="block.categories?.length"
            class="flex flex-wrap gap-2"
          >
            <li
              v-for="key in block.categories"
              :key="key"
            >
              <ChangelogCategoryTag
                :label="categoryLabel(key)"
                :accent="categoryAccent(key)"
              />
            </li>
          </ul>
        </div>
        <h1
          v-editable-field="{ id: block.id, field: 'title' }"
          class="text-title text-balance text-ink"
        >
          {{ block.title }}
        </h1>
        <p
          v-editable-field="{ id: block.id, field: 'teaser' }"
          class="max-w-[58ch] text-lead text-ink-soft"
        >
          {{ block.teaser }}
        </p>
      </div>
    </PageSection>

    <PageSection
      v-if="block.image"
      as="div"
      :seam="false"
      pad="none"
    >
      <figure>
        <NuxtImg
          :src="block.image.full_path"
          :alt="block.image.data?.alt || ''"
          :width="block.image.metadata?.width"
          :height="block.image.metadata?.height"
          sizes="xs:100vw xl:1296px"
          loading="eager"
          fetchpriority="high"
          class="w-full rounded-sm border border-line-strong object-cover"
        />
      </figure>
    </PageSection>

    <B10cksComponent
      v-for="b in block.body"
      :key="b.id"
      :block="b"
      :is-first="false"
    />

    <PageSection
      v-if="olderEntry || newerEntry"
      as="div"
      pad="sm"
    >
      <nav class="grid gap-4 md:grid-cols-2">
        <div
          v-if="olderEntry"
          v-spotlight
          class="spotlight panel group/entry flex flex-col gap-2 p-6"
        >
          <p class="flex items-center gap-1.5 text-sm text-ink-mute">
            <Icon
              name="lucide:arrow-left"
              aria-hidden="true"
              class="size-3.5"
            />
            {{ t('changelog.previous', 'Previous update') }}
          </p>
          <p class="text-[1.125rem] leading-snug font-[540] tracking-[-0.015em] text-ink">
            <NuxtLink
              :to="entryPath(olderEntry)"
              class="after:absolute after:inset-0 after:z-2 focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-brand"
            >
              {{ olderEntry.content.title }}
            </NuxtLink>
          </p>
        </div>
        <div
          v-if="newerEntry"
          v-spotlight
          class="spotlight panel group/entry flex flex-col gap-2 p-6 text-right md:col-start-2"
        >
          <p class="flex items-center justify-end gap-1.5 text-sm text-ink-mute">
            {{ t('changelog.next', 'Next update') }}
            <Icon
              name="lucide:arrow-right"
              aria-hidden="true"
              class="size-3.5"
            />
          </p>
          <p class="text-[1.125rem] leading-snug font-[540] tracking-[-0.015em] text-ink">
            <NuxtLink
              :to="entryPath(newerEntry)"
              class="after:absolute after:inset-0 after:z-2 focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-brand"
            >
              {{ newerEntry.content.title }}
            </NuxtLink>
          </p>
        </div>
      </nav>
    </PageSection>
  </main>
</template>
