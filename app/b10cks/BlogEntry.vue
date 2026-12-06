<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksBlogEntry, B10cksConfig } from '~/b10cks/types'

const props = defineProps<{ block: B10cksBlogEntry; content: IBContent }>()
defineOptions({ inheritAttrs: false })

const config = inject<Ref<B10cksConfig>>('config')
const { t } = await useB10cksTranslations()
const { resolve } = await useCategories('blog-categories')
const { entries } = await useBlogEntries()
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
    ...(props.block.author ? { author: { name: props.block.author } } : {}),
  }),
])

const isStory = computed(() => props.block.type === 'story')
const hasCustomer = computed(
  () =>
    isStory.value &&
    Boolean(
      props.block.customerName ||
      props.block.customerLogo ||
      props.block.industry ||
      props.block.companySize ||
      props.block.customerProfile?.rows?.length ||
      props.block.customerRegions?.rows?.length
    )
)
const back = computed(() => ({
  to: toContent(props.content.full_slug.split('/').slice(0, -1).join('/')),
  label: t('blog.back', 'Back to blog'),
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
        <UiBadge
          v-if="isStory"
          tone="brand"
        >
          {{ t('blog.storyTag', 'Customer story') }}
        </UiBadge>
        <span
          v-if="block.author"
          v-editable-field="{ id: block.id, field: 'author' }"
        >
          {{ block.author }}
        </span>
        <span
          v-if="block.readingTime"
          v-editable-field="{ id: block.id, field: 'readingTime' }"
        >
          {{ t('blog.readingTime', '{count} min read', { count: block.readingTime }) }}
        </span>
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

    <PageSection
      v-if="hasCustomer"
      as="div"
      :seam="false"
      pad="none"
      :aria-label="t('blog.customer.about', 'About the customer')"
    >
      <CustomerPanel :story="block" />
    </PageSection>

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
        :label="t('blog.entryNav', 'More posts')"
        :older-label="t('blog.previous', 'Previous post')"
        :newer-label="t('blog.next', 'Next post')"
      />
    </PageSection>
  </main>
</template>
