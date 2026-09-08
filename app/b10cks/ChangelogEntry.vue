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
  return `/${locale.value}/${parentSlug}`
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
  return `/${locale.value}/${entry.full_slug}`
}
</script>

<template>
  <main
    v-editable="block"
    class="content-grid mb-24 space-y-24 xl:mb-48 xl:space-y-32 [&>:first-child]:mt-24 xl:[&>:first-child]:mt-32"
  >
    <header class="content-narrow space-y-6">
      <p>
        <NuxtLink
          :to="backPath"
          class="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-muted-foreground uppercase transition-colors duration-200 hover:text-primary"
        >
          <Icon
            name="lucide:arrow-left"
            aria-hidden="true"
          />
          {{ t('changelog.back', 'Back to changelog') }}
        </NuxtLink>
      </p>
      <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
        <time
          :datetime="block.date"
          class="font-mono text-xs tracking-wider text-primary uppercase"
        >
          {{ formatDate(block.date) }}
        </time>
        <span
          v-if="block.version"
          v-editable-field="{ id: block.id, field: 'version' }"
          class="font-mono text-xs text-muted-foreground"
        >
          {{ block.version }}
        </span>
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
        class="text-4xl font-semibold tracking-tight text-balance text-primary md:text-6xl"
      >
        {{ block.title }}
      </h1>
      <p
        v-editable-field="{ id: block.id, field: 'teaser' }"
        class="max-w-prose text-lg text-muted-foreground"
      >
        {{ block.teaser }}
      </p>
    </header>

    <figure v-if="block.image">
      <NuxtImg
        :src="block.image.full_path"
        :alt="block.image.data?.alt || ''"
        :width="block.image.metadata?.width"
        :height="block.image.metadata?.height"
        sizes="xs:100vw xl:1296px"
        loading="eager"
        fetchpriority="high"
        class="w-full rounded-lg border border-border-strong object-cover"
      />
    </figure>

    <B10cksComponent
      v-for="b in block.body"
      :key="b.id"
      :block="b"
      :is-first="false"
    />

    <nav
      v-if="olderEntry || newerEntry"
      class="content-narrow grid gap-4 md:grid-cols-2"
    >
      <article
        v-if="olderEntry"
        class="group block-panel relative space-y-2 p-6 transition-colors duration-200 focus-within:border-ring hover:border-border-strong"
      >
        <p
          class="flex items-center gap-1.5 font-mono text-xs tracking-wider text-muted-foreground uppercase"
        >
          <Icon
            name="lucide:arrow-left"
            aria-hidden="true"
          />
          {{ t('changelog.previous', 'Previous update') }}
        </p>
        <h2 class="font-semibold text-primary">
          <NuxtLink
            :to="entryPath(olderEntry)"
            class="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {{ olderEntry.content.title }}
          </NuxtLink>
        </h2>
      </article>
      <article
        v-if="newerEntry"
        class="group block-panel relative space-y-2 p-6 text-right transition-colors duration-200 focus-within:border-ring hover:border-border-strong md:col-start-2"
      >
        <p
          class="flex items-center justify-end gap-1.5 font-mono text-xs tracking-wider text-muted-foreground uppercase"
        >
          {{ t('changelog.next', 'Next update') }}
          <Icon
            name="lucide:arrow-right"
            aria-hidden="true"
          />
        </p>
        <h2 class="font-semibold text-primary">
          <NuxtLink
            :to="entryPath(newerEntry)"
            class="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {{ newerEntry.content.title }}
          </NuxtLink>
        </h2>
      </article>
    </nav>
  </main>
</template>
