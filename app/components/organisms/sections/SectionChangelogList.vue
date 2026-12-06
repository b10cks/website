<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksChangelogEntry, B10cksChangelogOverview } from '~/b10cks/types'
import type { Category } from '~/composables/useCategories'

/** Every changelog entry, grouped by month and filterable by category. */
const props = defineProps<{
  block: B10cksChangelogOverview
  entries: IBContent<B10cksChangelogEntry>[]
  categories: Category[]
  headingLevel: 'h1' | 'h2'
}>()

const { t } = await useB10cksTranslations()
const toContent = useContentPath()
const formatDate = useIntlDateFormat({ dateStyle: 'long' })
const formatMonth = useIntlDateFormat({ month: 'long', year: 'numeric' })

const { active, options, filtered, select } = useCategoryFilter(
  () => props.entries,
  () => props.categories
)

const months = computed(() => {
  const groups: { month: string; items: IBContent<B10cksChangelogEntry>[] }[] = []
  for (const entry of filtered.value) {
    const month = formatMonth(entry.content.date)
    const current = groups.at(-1)
    if (current?.month === month) current.items.push(entry)
    else groups.push({ month, items: [entry] })
  }
  return groups
})

const categoriesOf = (entry: IBContent<B10cksChangelogEntry>) =>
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
      :all-label="t('changelog.filter.all', 'All updates')"
      :group-label="t('changelog.filterLabel', 'Filter updates by category')"
      :status="t('changelog.results', '{count} updates shown', { count: filtered.length })"
      @select="select"
    />

    <div
      v-if="months.length"
      class="mt-16 space-y-16 md:mt-20 md:space-y-20"
    >
      <section
        v-for="group in months"
        :key="group.month"
      >
        <h2 class="mb-6 text-headline text-ink">{{ group.month }}</h2>
        <ol
          v-reveal
          class="border-t border-line"
        >
          <li
            v-for="(entry, i) in group.items"
            :key="entry.id"
            class="reveal-item group/entry relative grid gap-x-12 gap-y-4 border-b border-line py-8 transition-colors duration-300 focus-within:bg-raised/40 hover:bg-raised/40 lg:grid-cols-[11rem_1fr] lg:py-10"
            :style="{ '--i': Math.min(i, 4) }"
          >
            <div
              class="flex flex-wrap items-center gap-3 text-sm text-ink-mute lg:flex-col lg:items-start"
            >
              <time :datetime="entry.content.date">{{ formatDate(entry.content.date) }}</time>
              <UiBadge v-if="entry.content.version">{{ entry.content.version }}</UiBadge>
            </div>
            <div class="flex max-w-[68ch] flex-col gap-3">
              <ul
                v-if="entry.content.categories?.length"
                class="flex flex-wrap gap-2"
              >
                <li
                  v-for="category in categoriesOf(entry)"
                  :key="category.key"
                >
                  <CategoryTag
                    :label="category.label"
                    :accent="category.accent"
                  />
                </li>
              </ul>
              <h3 class="text-headline text-ink">
                <CardLink :to="toContent(entry.full_slug)">{{ entry.content.title }}</CardLink>
              </h3>
              <p class="text-lead text-ink-soft">{{ entry.content.teaser }}</p>
              <NuxtImg
                v-if="entry.content.image"
                :src="entry.content.image.full_path"
                :alt="entry.content.image.data?.alt || ''"
                :width="entry.content.image.metadata?.width"
                :height="entry.content.image.metadata?.height"
                sizes="xs:100vw sm:90vw lg:720px"
                loading="lazy"
                class="mt-2 w-full rounded-sm border border-line object-cover"
              />
              <p
                aria-hidden="true"
                class="flex items-center gap-1.5 pt-1 text-[0.9375rem] font-[520] text-ink-soft transition-colors duration-300 group-hover/entry:text-brand-bright"
              >
                {{ t('changelog.readMore', 'Read more') }}
                <Icon
                  name="lucide:arrow-right"
                  class="size-3.5 transition-transform duration-300 ease-spring group-hover/entry:translate-x-0.5"
                />
              </p>
            </div>
          </li>
        </ol>
      </section>
    </div>
    <p
      v-else
      class="panel mt-16 p-12 text-center text-ink-mute"
    >
      {{ t('changelog.empty', 'No updates match this filter yet.') }}
    </p>
  </PageSection>
</template>
