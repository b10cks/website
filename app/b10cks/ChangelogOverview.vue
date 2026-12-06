<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksChangelogEntry, B10cksChangelogOverview } from '~/b10cks/types'

const props = defineProps<{ block: B10cksChangelogOverview; isFirst?: boolean }>()

const { locale } = useI18n()
const route = useRoute()
const router = useRouter()

const { entries } = await useChangelogEntries()
const { categories, categoryLabel, categoryAccent } = await useChangelogCategories()
const { t } = await useB10cksTranslations()

const formatDate = useIntlDateFormat({ dateStyle: 'long' })
const formatMonth = useIntlDateFormat({ month: 'long', year: 'numeric' })

const activeCategory = computed(() => {
  const value = route.query.category
  return typeof value === 'string' && categories.value.some((category) => category.key === value)
    ? value
    : null
})

const counts = computed(() => {
  const result: Record<string, number> = {}
  for (const entry of entries.value ?? []) {
    for (const key of entry.content.categories ?? []) {
      result[key] = (result[key] ?? 0) + 1
    }
  }
  return result
})

const visibleCategories = computed(() =>
  categories.value.filter((category) => (counts.value[category.key] ?? 0) > 0)
)

const filteredEntries = computed(() => {
  const list = entries.value ?? []
  const category = activeCategory.value
  return category ? list.filter((entry) => entry.content.categories?.includes(category)) : list
})

const groupedByMonth = computed(() => {
  const groups: { month: string; items: IBContent<B10cksChangelogEntry>[] }[] = []
  for (const entry of filteredEntries.value) {
    const month = formatMonth(entry.content.date)
    const current = groups[groups.length - 1]
    if (current && current.month === month) {
      current.items.push(entry)
    } else {
      groups.push({ month, items: [entry] })
    }
  }
  return groups
})

function setCategory(key: string | null) {
  router.replace({ query: { ...route.query, category: key ?? undefined } })
}

function entryPath(entry: IBContent<B10cksChangelogEntry>) {
  return contentPath(locale.value, entry.full_slug)
}

function filterClass(active: boolean) {
  return [
    'inline-flex h-9 items-center gap-2 rounded-xs border px-3 text-sm font-[520] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
    active
      ? 'border-line-bright bg-raised-2 text-ink'
      : 'border-line text-ink-mute hover:border-line-strong hover:text-ink',
  ]
}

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
      :as="isFirst ? 'h1' : 'h2'"
    />
    <div
      v-reveal
      role="group"
      :aria-label="t('changelog.filterLabel', 'Filter updates by category')"
      class="mt-12 flex flex-wrap items-center gap-2"
    >
      <button
        type="button"
        :aria-pressed="!activeCategory"
        :class="filterClass(!activeCategory)"
        @click="setCategory(null)"
      >
        {{ t('changelog.filter.all', 'All updates') }}
        <span
          aria-hidden="true"
          class="text-ink-faint"
          >{{ entries?.length ?? 0 }}</span
        >
      </button>
      <button
        v-for="category in visibleCategories"
        :key="category.key"
        type="button"
        :aria-pressed="activeCategory === category.key"
        :class="filterClass(activeCategory === category.key)"
        @click="setCategory(category.key)"
      >
        <span
          aria-hidden="true"
          class="size-1.5 rounded-full"
          :style="{ background: categoryAccent(category.key) }"
        />
        {{ category.label }}
        <span
          aria-hidden="true"
          class="text-ink-faint"
          >{{ counts[category.key] ?? 0 }}</span
        >
      </button>
    </div>

    <p
      role="status"
      class="sr-only"
    >
      {{ t('changelog.results', '{count} updates shown', { count: filteredEntries.length }) }}
    </p>

    <div
      v-if="groupedByMonth.length"
      class="mt-16 space-y-16 md:mt-20 md:space-y-20"
    >
      <section
        v-for="group in groupedByMonth"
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
                  v-for="key in entry.content.categories"
                  :key="key"
                >
                  <ChangelogCategoryTag
                    :label="categoryLabel(key)"
                    :accent="categoryAccent(key)"
                  />
                </li>
              </ul>
              <h3 class="text-headline text-ink">
                <NuxtLink
                  :to="entryPath(entry)"
                  class="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand"
                >
                  {{ entry.content.title }}
                </NuxtLink>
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
                class="flex items-center gap-1.5 pt-1 text-[0.9375rem] font-[520] text-ink-soft transition-colors duration-300 group-hover/entry:text-brand-bright"
              >
                {{ t('changelog.readMore', 'Read more') }}
                <Icon
                  name="lucide:arrow-right"
                  aria-hidden="true"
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
