<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksChangelogEntry, B10cksConfig } from '~/b10cks/types'

const props = defineProps<{ block: B10cksChangelogEntry; content: IBContent }>()
defineOptions({ inheritAttrs: false })

const config = inject<Ref<B10cksConfig>>('config')
const { t } = await useB10cksTranslations()
const { resolve } = await useCategories('changelog-categories')
const { entries } = await useChangelogEntries()
const { older, newer } = useEntryNeighbours(entries, props.content.id)
const toContent = useContentPath()

useB10cksSeo({
  block: computed(() => props.block),
  content: computed(() => props.content),
  metaPath: () => ({
    ...props.block.meta,
    title: props.block.meta?.title || props.block.title,
    description: props.block.meta?.description || props.block.teaser,
    ogImage: props.block.meta?.ogImage || props.block.image || config?.value?.ogImage,
  }),
  defaultOgImage: config?.value?.ogImage,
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

const back = computed(() => ({
  to: toContent(props.content.full_slug.split('/').slice(0, -1).join('/')),
  label: t('changelog.back', 'Back to changelog'),
}))
</script>

<template>
  <main
    id="main"
    v-editable="block"
    class="rails relative isolate flex-1"
  >
    <ArticleHeader
      :block-id="block.id"
      :back="back"
      :date="block.date"
      :title="block.title"
      :teaser="block.teaser"
      :image="block.image"
    >
      <template #meta>
        <UiBadge v-if="block.version">
          <span v-editable-field="{ id: block.id, field: 'version' }">{{ block.version }}</span>
        </UiBadge>
        <ul
          v-if="block.categories?.length"
          class="flex flex-wrap gap-2"
        >
          <li
            v-for="category in resolve(block.categories)"
            :key="category.key"
          >
            <CategoryTag
              :label="category.label"
              :accent="category.accent"
            />
          </li>
        </ul>
      </template>
    </ArticleHeader>

    <B10cksComponent
      v-for="section in block.body"
      :key="section.id"
      :block="section"
    />

    <PageSection
      v-if="older || newer"
      as="div"
      pad="sm"
    >
      <EntryPager
        :older="older"
        :newer="newer"
        :label="t('changelog.entryNav', 'More updates')"
        :older-label="t('changelog.previous', 'Previous update')"
        :newer-label="t('changelog.next', 'Next update')"
      />
    </PageSection>
  </main>
</template>
