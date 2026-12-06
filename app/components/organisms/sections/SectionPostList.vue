<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksBlogEntry, B10cksBlogOverview } from '~/b10cks/types'
import type { Category } from '~/composables/useCategories'

/** All blog posts as cards, filterable by category. */
const props = defineProps<{
  block: B10cksBlogOverview
  entries: IBContent<B10cksBlogEntry>[]
  categories: Category[]
  headingLevel: 'h1' | 'h2'
}>()

const { t } = await useB10cksTranslations()
const { active, options, filtered, select } = useCategoryFilter(
  () => props.entries,
  () => props.categories
)

const categoriesOf = (entry: IBContent<B10cksBlogEntry>) =>
  props.categories.filter((category) => entry.content.categories?.includes(category.key))
</script>

<template>
  <PageSection
    v-editable="block"
    pad="md"
  >
    <SectionIntro
      v-if="block.header || block.subheader || block.intro"
      :block-id="block.id"
      :eyebrow="block.subheader"
      :title="block.header"
      :lead="block.intro"
      :as="headingLevel"
    />
    <CategoryFilter
      v-reveal
      class="mt-12"
      :options="options"
      :active="active"
      :total="entries.length"
      :all-label="t('blog.filter.all', 'All posts')"
      :group-label="t('blog.filterLabel', 'Filter posts by category')"
      :status="t('blog.results', '{count} posts shown', { count: filtered.length })"
      @select="select"
    />

    <ol
      v-if="filtered.length"
      v-reveal
      class="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <li
        v-for="(entry, i) in filtered"
        :key="entry.id"
        class="reveal-item"
        :style="{ '--i': Math.min(i, 5) }"
      >
        <PostCard
          :entry="entry"
          :categories="categoriesOf(entry)"
        />
      </li>
    </ol>
    <p
      v-else
      class="panel mt-12 p-12 text-center text-ink-mute"
    >
      {{ t('blog.empty', 'No posts match this filter yet.') }}
    </p>
  </PageSection>
</template>
