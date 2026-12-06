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
  return contentPath(locale.value, parentSlug)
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
  return contentPath(locale.value, entry.full_slug)
}
</script>

<template>
  <main v-editable="block">
    <PageSection
      as="header"
      :seam="false"
      pad="sm"
    >
      <div class="flex max-w-[52rem] flex-col items-start gap-6">
        <UiArrowLink :to="backPath">{{ t('blog.back', 'Back to blog') }}</UiArrowLink>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-mute">
          <time :datetime="block.date">{{ formatDate(block.date) }}</time>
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
          class="text-title text-balance text-ink"
        >
          {{ block.title }}
        </h1>
        <p
          v-editable-field="{ id: block.id, field: 'teaser' }"
          class="max-w-[58ch] text-lead text-ink-soft"
        >
          {{ block.teaser }}
        </p>
      </div>
    </PageSection>

    <PageSection
      v-if="block.image"
      as="div"
      :seam="false"
      pad="none"
    >
      <figure>
        <NuxtImg
          :src="block.image.full_path"
          :alt="block.image.data?.alt || ''"
          :width="block.image.metadata?.width"
          :height="block.image.metadata?.height"
          sizes="xs:100vw xl:1296px"
          loading="eager"
          fetchpriority="high"
          class="w-full rounded-sm border border-line-strong object-cover"
        />
      </figure>
    </PageSection>

    <PageSection
      v-if="hasCustomerPanel"
      as="div"
      :seam="false"
      pad="none"
      :aria-label="t('blog.customer.about', 'About the customer')"
    >
      <dl class="panel grid gap-px overflow-hidden bg-line sm:grid-cols-[1.5fr_1fr_1fr]">
        <div class="flex flex-col gap-3 bg-raised p-6">
          <dt class="kicker">{{ t('blog.customer.label', 'Customer') }}</dt>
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
              class="font-[540] text-ink"
            >
              {{ block.customerName }}
            </p>
            <p v-if="block.customerWebsite && customerWebsiteHost">
              <UiArrowLink
                :to="block.customerWebsite"
                target="_blank"
              >
                {{ customerWebsiteHost }}
              </UiArrowLink>
            </p>
          </dd>
        </div>
        <div
          v-for="fact in customerFacts"
          :key="fact.key"
          class="flex flex-col gap-3 bg-raised p-6"
        >
          <dt class="kicker">{{ fact.label }}</dt>
          <dd class="text-ink">{{ fact.value }}</dd>
        </div>
        <div
          v-if="profile.length"
          class="flex flex-col gap-3 bg-raised p-6 sm:col-span-full"
        >
          <dt class="kicker">{{ t('caseStudy.companyProfile', 'Company profile') }}</dt>
          <dd>
            <ul class="flex flex-wrap gap-2">
              <li
                v-for="label in profile"
                :key="label"
              >
                <UiBadge>{{ label }}</UiBadge>
              </li>
            </ul>
          </dd>
        </div>
        <div
          v-if="regions.length"
          class="flex flex-col gap-3 bg-raised p-6 sm:col-span-full"
        >
          <dt class="kicker">{{ t('blog.customer.regions', 'Regions') }}</dt>
          <dd>
            <ul class="flex flex-wrap gap-2">
              <li
                v-for="region in regions"
                :key="region"
              >
                <UiBadge>{{ region }}</UiBadge>
              </li>
            </ul>
          </dd>
        </div>
      </dl>
    </PageSection>

    <B10cksComponent
      v-for="b in block.body"
      :key="b.id"
      :block="b"
      :is-first="false"
    />

    <PageSection
      v-if="olderEntry || newerEntry"
      as="div"
      pad="sm"
    >
      <nav
        :aria-label="t('blog.entryNav', 'More posts')"
        class="grid gap-4 md:grid-cols-2"
      >
        <div
          v-if="olderEntry"
          v-spotlight
          class="spotlight panel group/entry flex flex-col gap-2 p-6"
        >
          <p class="flex items-center gap-1.5 text-sm text-ink-mute">
            <Icon
              name="lucide:arrow-left"
              aria-hidden="true"
              class="size-3.5"
            />
            {{ t('blog.previous', 'Previous post') }}
          </p>
          <p class="text-[1.125rem] leading-snug font-[540] tracking-[-0.015em] text-ink">
            <NuxtLink
              :to="entryPath(olderEntry)"
              class="after:absolute after:inset-0 after:z-2 focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-brand"
            >
              {{ olderEntry.content.title }}
            </NuxtLink>
          </p>
        </div>
        <div
          v-if="newerEntry"
          v-spotlight
          class="spotlight panel group/entry flex flex-col gap-2 p-6 text-right md:col-start-2"
        >
          <p class="flex items-center justify-end gap-1.5 text-sm text-ink-mute">
            {{ t('blog.next', 'Next post') }}
            <Icon
              name="lucide:arrow-right"
              aria-hidden="true"
              class="size-3.5"
            />
          </p>
          <p class="text-[1.125rem] leading-snug font-[540] tracking-[-0.015em] text-ink">
            <NuxtLink
              :to="entryPath(newerEntry)"
              class="after:absolute after:inset-0 after:z-2 focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-brand"
            >
              {{ newerEntry.content.title }}
            </NuxtLink>
          </p>
        </div>
      </nav>
    </PageSection>
  </main>
</template>
