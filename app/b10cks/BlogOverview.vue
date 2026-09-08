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
      title: 'b10cks Blog',
      href: '/blog.xml',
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
      :aria-label="t('blog.filterLabel', 'Filter posts by category')"
      class="fx-item flex flex-wrap items-center gap-2"
      style="--fx-i: 3"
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
      {{ t('blog.results', '{count} posts shown', { count: filteredEntries.length }) }}
    </p>

    <ol
      v-if="filteredEntries.length"
      class="block-grid sm:grid-cols-2 xl:grid-cols-3"
    >
      <li
        v-for="(entry, index) in filteredEntries"
        :key="entry.id"
        class="fx-item fx-fade bg-card"
        :style="{ '--fx-i': Math.min(index, 8) }"
      >
        <article
          class="group relative flex h-full flex-col transition-shadow duration-300 ease-butter focus-within:shadow-[inset_0_0_0_1px_var(--color-mark)] hover:shadow-[inset_0_0_0_1px_var(--color-mark)]"
        >
          <NuxtImg
            v-if="entry.content.image"
            :src="entry.content.image.full_path"
            :alt="entry.content.image.data?.alt || ''"
            :width="entry.content.image.metadata?.width"
            :height="entry.content.image.metadata?.height"
            sizes="xs:100vw sm:50vw xl:33vw"
            loading="lazy"
            class="aspect-[3/2] w-full border-b border-border object-cover"
          />
          <div class="flex flex-1 flex-col gap-3 p-6">
            <p class="flex flex-wrap items-center gap-x-4 gap-y-1">
              <time
                :datetime="entry.content.date"
                class="font-mono text-xs tracking-wider text-primary uppercase"
              >
                {{ formatDate(entry.content.date) }}
              </time>
              <span
                v-if="entry.content.type === 'story'"
                class="eyebrow"
              >
                {{ t('blog.storyTag', 'Customer story') }}
              </span>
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
            <h3 class="text-xl font-semibold tracking-tight text-balance text-primary">
              <NuxtLink
                :to="entryPath(entry)"
                class="after:absolute after:inset-0 focus-visible:outline-none"
              >
                {{ entry.content.title }}
              </NuxtLink>
            </h3>
            <p class="line-clamp-3 text-sm text-muted-foreground">{{ entry.content.teaser }}</p>
            <p
              class="mt-auto flex items-center gap-2 pt-2 font-mono text-xs tracking-wider text-muted-foreground uppercase"
            >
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
              <span
                v-else-if="entry.content.author"
                class="normal-case"
              >
                {{ entry.content.author }}
              </span>
              <Icon
                name="lucide:arrow-right"
                aria-hidden="true"
                class="ml-auto text-accent-foreground transition-[transform,color] duration-300 ease-butter group-hover:translate-x-0.5 group-hover:text-primary"
              />
            </p>
          </div>
        </article>
      </li>
    </ol>
    <p
      v-else
      class="block-panel p-12 text-center text-muted-foreground"
    >
      {{ t('blog.empty', 'No posts match this filter yet.') }}
    </p>
  </section>
</template>
