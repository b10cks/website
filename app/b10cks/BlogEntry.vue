<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksBlogEntry } from '~/composables/useBlogEntries'

import type { B10cksConfig } from './types'

const props = defineProps<{ block: B10cksBlogEntry; content: IBContent }>()
defineOptions({
  inheritAttrs: false,
})

const { locale } = useI18n()
const { useB10cksConfig } = useB10cksApi()
const { config } = await useB10cksConfig<B10cksConfig>()

const { t } = await useB10cksTranslations()
const { categoryLabel, categoryAccent } = await useBlogCategories()
const { entries } = await useBlogEntries()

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
    ...(props.block.author ? { author: { name: props.block.author } } : {}),
  }),
])

const isStory = computed(() => props.block.type === 'story')
interface LabelTable {
  rows?: Array<{ cells: { label?: string } }>
}

function tableLabels(table?: LabelTable): string[] {
  return (table?.rows ?? [])
    .map((row) => row.cells.label)
    .filter((label): label is string => typeof label === 'string' && label.length > 0)
}

const profile = computed(() => tableLabels(props.block.customerProfile))
const regions = computed(() => tableLabels(props.block.customerRegions))

const customerFacts = computed(() =>
  [
    {
      key: 'industry',
      label: t('blog.customer.industry', 'Industry'),
      value: props.block.industry,
    },
    {
      key: 'companySize',
      label: t('blog.customer.companySize', 'Company size'),
      value: props.block.companySize,
    },
  ].filter((fact): fact is { key: string; label: string; value: string } => Boolean(fact.value))
)

const customerWebsiteHost = computed(() => {
  if (!props.block.customerWebsite) {
    return null
  }
  try {
    return new URL(props.block.customerWebsite).host
  } catch {
    return props.block.customerWebsite
  }
})

const hasCustomerPanel = computed(
  () =>
    isStory.value &&
    Boolean(
      props.block.customerName ||
      props.block.customerLogo ||
      customerFacts.value.length ||
      profile.value.length ||
      regions.value.length
    )
)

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

function entryPath(entry: IBContent<B10cksBlogEntry>) {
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
          {{ t('blog.back', 'Back to blog') }}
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
          v-if="isStory"
          class="eyebrow"
        >
          {{ t('blog.storyTag', 'Customer story') }}
        </span>
        <span
          v-if="block.author"
          v-editable-field="{ id: block.id, field: 'author' }"
          class="font-mono text-xs text-muted-foreground"
        >
          {{ block.author }}
        </span>
        <span
          v-if="block.readingTime"
          v-editable-field="{ id: block.id, field: 'readingTime' }"
          class="font-mono text-xs tracking-wider text-muted-foreground uppercase"
        >
          {{ t('blog.readingTime', '{count} min read', { count: block.readingTime }) }}
        </span>
        <ul
          v-if="block.categories?.length"
          class="flex flex-wrap gap-2"
        >
          <li
            v-for="key in block.categories"
            :key="key"
          >
            <BlogCategoryTag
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

    <aside
      v-if="hasCustomerPanel"
      :aria-label="t('blog.customer.about', 'About the customer')"
      class="content-narrow"
    >
      <dl class="block-grid sm:grid-cols-[1.5fr_1fr_1fr]">
        <div class="space-y-3 bg-card p-6">
          <dt class="eyebrow">{{ t('blog.customer.label', 'Customer') }}</dt>
          <dd class="space-y-3">
            <NuxtImg
              v-if="block.customerLogo"
              :src="block.customerLogo.full_path"
              :alt="block.customerName || ''"
              height="32"
              sizes="160px"
              loading="lazy"
              class="h-8 w-auto"
            />
            <p
              v-if="block.customerName"
              class="font-semibold text-primary"
            >
              {{ block.customerName }}
            </p>
            <p v-if="block.customerWebsite && customerWebsiteHost">
              <a
                :href="block.customerWebsite"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-muted-foreground uppercase transition-colors duration-200 hover:text-primary"
              >
                {{ customerWebsiteHost }}
                <Icon
                  name="lucide:arrow-up-right"
                  aria-hidden="true"
                />
              </a>
            </p>
          </dd>
        </div>
        <div
          v-for="fact in customerFacts"
          :key="fact.key"
          class="space-y-3 bg-card p-6"
        >
          <dt class="eyebrow">{{ fact.label }}</dt>
          <dd class="font-mono text-sm text-foreground">{{ fact.value }}</dd>
        </div>
        <div
          v-if="profile.length"
          class="space-y-3 bg-card p-6 sm:col-span-full"
        >
          <dt class="eyebrow">{{ t('caseStudy.companyProfile', 'Company profile') }}</dt>
          <dd>
            <ul class="flex flex-wrap gap-2">
              <li
                v-for="label in profile"
                :key="label"
                class="inline-flex items-center rounded-md border border-border px-3 py-1.5 font-mono text-xs tracking-wider text-muted-foreground uppercase"
              >
                {{ label }}
              </li>
            </ul>
          </dd>
        </div>
        <div
          v-if="regions.length"
          class="space-y-3 bg-card p-6 sm:col-span-full"
        >
          <dt class="eyebrow">{{ t('blog.customer.regions', 'Regions') }}</dt>
          <dd>
            <ul class="flex flex-wrap gap-2">
              <li
                v-for="region in regions"
                :key="region"
                class="inline-flex items-center rounded-md border border-border px-3 py-1.5 font-mono text-xs tracking-wider text-muted-foreground uppercase"
              >
                {{ region }}
              </li>
            </ul>
          </dd>
        </div>
      </dl>
    </aside>

    <B10cksComponent
      v-for="b in block.body"
      :key="b.id"
      :block="b"
      :is-first="false"
    />

    <nav
      v-if="olderEntry || newerEntry"
      :aria-label="t('blog.entryNav', 'More posts')"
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
          {{ t('blog.previous', 'Previous post') }}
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
          {{ t('blog.next', 'Next post') }}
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
