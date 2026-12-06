<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksBlogEntry } from '~/composables/useBlogEntries'

import type { B10cksBlogOverview } from './types'

defineProps<{ block: B10cksBlogOverview; isFirst?: boolean }>()

const { locale } = useI18n()
const route = useRoute()
const router = useRouter()

const { entries } = await useBlogEntries()
const { categories, categoryLabel, categoryAccent } = await useBlogCategories()
const { t } = await useB10cksTranslations()

const formatDate = useIntlDateFormat({ dateStyle: 'long' })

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

function setCategory(key: string | null) {
  router.replace({ query: { ...route.query, category: key ?? undefined } })
}

function entryPath(entry: IBContent<B10cksBlogEntry>) {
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
      title: 'b10cks Blog',
      href: '/blog.xml',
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
      :aria-label="t('blog.filterLabel', 'Filter posts by category')"
      class="mt-12 flex flex-wrap items-center gap-2"
    >
      <button
        type="button"
        :aria-pressed="!activeCategory"
        :class="filterClass(!activeCategory)"
        @click="setCategory(null)"
      >
        {{ t('blog.filter.all', 'All posts') }}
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
      {{ t('blog.results', '{count} posts shown', { count: filteredEntries.length }) }}
    </p>

    <ol
      v-if="filteredEntries.length"
      v-reveal
      class="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <li
        v-for="(entry, i) in filteredEntries"
        :key="entry.id"
        v-spotlight
        class="spotlight panel reveal-item group/entry flex flex-col overflow-hidden"
        :style="{ '--i': Math.min(i, 5) }"
      >
        <NuxtImg
          v-if="entry.content.image"
          :src="entry.content.image.full_path"
          :alt="entry.content.image.data?.alt || ''"
          :width="entry.content.image.metadata?.width"
          :height="entry.content.image.metadata?.height"
          sizes="xs:100vw sm:50vw xl:33vw"
          loading="lazy"
          class="aspect-[3/2] w-full border-b border-line object-cover"
        />
        <div class="flex flex-1 flex-col gap-3 p-6">
          <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-mute">
            <time :datetime="entry.content.date">{{ formatDate(entry.content.date) }}</time>
            <UiBadge
              v-if="entry.content.type === 'story'"
              tone="brand"
            >
              {{ t('blog.storyTag', 'Customer story') }}
            </UiBadge>
          </p>
          <ul
            v-if="entry.content.categories?.length"
            class="flex flex-wrap gap-2"
          >
            <li
              v-for="key in entry.content.categories"
              :key="key"
            >
              <BlogCategoryTag
                :label="categoryLabel(key)"
                :accent="categoryAccent(key)"
              />
            </li>
          </ul>
          <h3 class="text-[1.125rem] leading-snug font-[540] tracking-[-0.015em] text-ink">
            <NuxtLink
              :to="entryPath(entry)"
              class="after:absolute after:inset-0 after:z-2 focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-brand"
            >
              {{ entry.content.title }}
            </NuxtLink>
          </h3>
          <p class="line-clamp-3 text-[0.9375rem] leading-relaxed text-ink-mute">
            {{ entry.content.teaser }}
          </p>
          <p class="mt-auto flex items-center gap-2 pt-2 text-sm text-ink-mute">
            <NuxtImg
              v-if="entry.content.type === 'story' && entry.content.customerLogo"
              :src="entry.content.customerLogo.full_path"
              :alt="entry.content.customerName || ''"
              height="20"
              sizes="80px"
              loading="lazy"
              class="h-5 w-auto"
            />
            <span v-if="entry.content.type === 'story' && entry.content.customerName">
              {{ entry.content.customerName }}
            </span>
            <span v-else-if="entry.content.author">{{ entry.content.author }}</span>
            <Icon
              name="lucide:arrow-right"
              aria-hidden="true"
              class="ml-auto size-4 text-ink-faint transition-all duration-300 ease-spring group-hover/entry:translate-x-1 group-hover/entry:text-ink"
            />
          </p>
        </div>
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
