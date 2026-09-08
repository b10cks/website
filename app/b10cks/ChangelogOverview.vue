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
  return `/${locale.value}/${entry.full_slug}`
}

function filterClass(active: boolean) {
  return [
    'inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2',
    active
      ? 'border-border-strong bg-secondary text-primary'
      : 'border-border text-muted-foreground hover:border-border-strong hover:text-primary',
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

const { elRef, isVisible } = useOnceVisible()
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    class="fx-group space-y-12"
    :data-visible="isVisible"
  >
    <header
      v-if="block.header || block.subheader || block.intro"
      class="space-y-6"
    >
      <p
        v-if="block.subheader"
        v-editable-field="{ id: block.id, field: 'subheader' }"
        class="eyebrow fx-item"
      >
        {{ block.subheader }}
      </p>
      <component
        :is="isFirst ? 'h1' : 'h2'"
        v-if="block.header"
        v-editable-field="{ id: block.id, field: 'header' }"
        class="fx-item text-4xl font-semibold tracking-tight text-balance text-primary md:text-5xl"
        style="--fx-i: 1"
      >
        {{ block.header }}
      </component>
      <p
        v-if="block.intro"
        v-editable-field="{ id: block.id, field: 'intro' }"
        class="fx-item max-w-prose text-lg text-muted-foreground"
        style="--fx-i: 2"
      >
        {{ block.intro }}
      </p>
    </header>

    <div
      role="group"
      :aria-label="t('changelog.filterLabel', 'Filter updates by category')"
      class="fx-item flex flex-wrap items-center gap-2"
      style="--fx-i: 3"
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
          class="text-muted-foreground"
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
          class="size-2 rounded-full"
          :style="{ background: categoryAccent(category.key) }"
        />
        {{ category.label }}
        <span
          aria-hidden="true"
          class="text-muted-foreground"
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
      class="space-y-16"
    >
      <section
        v-for="group in groupedByMonth"
        :key="group.month"
      >
        <h2 class="eyebrow mb-6">{{ group.month }}</h2>
        <ol class="space-y-6">
          <li
            v-for="entry in group.items"
            :key="entry.id"
          >
            <article
              class="group block-panel relative grid gap-x-8 gap-y-3 p-6 transition-colors duration-300 ease-butter focus-within:border-ring hover:border-[var(--color-mark)] md:grid-cols-[9.5rem_1fr] md:p-8"
            >
              <aside class="space-y-4">
                <time
                  :datetime="entry.content.date"
                  class="block font-mono text-xs tracking-wider text-primary uppercase"
                >
                  {{ formatDate(entry.content.date) }}
                </time>
                <OverdrawnBorder
                  v-if="entry.content.version"
                  class="w-fit px-1.5 py-1 font-mono text-xs text-muted-foreground"
                >
                  {{ entry.content.version }}
                </OverdrawnBorder>
              </aside>
              <div class="space-y-3">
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
                <h3 class="text-2xl font-semibold tracking-tight text-balance text-primary">
                  <NuxtLink
                    :to="entryPath(entry)"
                    class="after:absolute after:inset-0 focus-visible:outline-none"
                  >
                    {{ entry.content.title }}
                  </NuxtLink>
                </h3>
                <p class="max-w-prose text-muted-foreground">{{ entry.content.teaser }}</p>
                <NuxtImg
                  v-if="entry.content.image"
                  :src="entry.content.image.full_path"
                  :alt="entry.content.image.data?.alt || ''"
                  :width="entry.content.image.metadata?.width"
                  :height="entry.content.image.metadata?.height"
                  sizes="xs:100vw sm:90vw lg:720px"
                  loading="lazy"
                  class="mt-2 w-full rounded-md border border-border object-cover"
                />
                <p
                  class="flex items-center gap-1.5 pt-1 font-mono text-xs tracking-wider text-accent-foreground uppercase"
                >
                  {{ t('changelog.readMore', 'Read more') }}
                  <Icon
                    name="lucide:arrow-right"
                    aria-hidden="true"
                    class="transition-[transform,color] duration-300 ease-butter group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </p>
              </div>
            </article>
          </li>
        </ol>
      </section>
    </div>
    <p
      v-else
      class="block-panel p-12 text-center text-muted-foreground"
    >
      {{ t('changelog.empty', 'No updates match this filter yet.') }}
    </p>
  </section>
</template>
