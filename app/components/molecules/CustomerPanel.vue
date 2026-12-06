<script setup lang="ts">
import type { B10cksBlogEntry } from '~/b10cks/types'

/** Facts about the customer of a story: logo, name, website, industry, size, profile, regions. */
const props = defineProps<{ story: B10cksBlogEntry }>()

const { t } = await useB10cksTranslations()

interface LabelTable {
  rows?: Array<{ cells: { label?: string } }>
}

const labelsOf = (table?: LabelTable) =>
  (table?.rows ?? []).map((row) => row.cells.label).filter((label): label is string => !!label)

const facts = computed(() =>
  [
    {
      key: 'industry',
      label: t('blog.customer.industry', 'Industry'),
      value: props.story.industry,
    },
    {
      key: 'companySize',
      label: t('blog.customer.companySize', 'Company size'),
      value: props.story.companySize,
    },
  ].filter((fact): fact is { key: string; label: string; value: string } => !!fact.value)
)

const lists = computed(() =>
  [
    {
      key: 'profile',
      label: t('caseStudy.companyProfile', 'Company profile'),
      items: labelsOf(props.story.customerProfile),
    },
    {
      key: 'regions',
      label: t('blog.customer.regions', 'Regions'),
      items: labelsOf(props.story.customerRegions),
    },
  ].filter((list) => list.items.length)
)

const websiteHost = computed(() => {
  const website = props.story.customerWebsite
  if (!website) return null
  try {
    return new URL(website).host
  } catch {
    return website
  }
})
</script>

<template>
  <dl class="panel grid gap-px overflow-hidden bg-line sm:grid-cols-[1.5fr_1fr_1fr]">
    <div class="flex flex-col gap-3 bg-raised p-6">
      <dt class="kicker">{{ t('blog.customer.label', 'Customer') }}</dt>
      <dd class="space-y-3">
        <NuxtImg
          v-if="story.customerLogo"
          :src="story.customerLogo.full_path"
          :alt="story.customerName || ''"
          height="32"
          sizes="160px"
          loading="lazy"
          class="h-8 w-auto"
        />
        <p
          v-if="story.customerName"
          class="font-[540] text-ink"
        >
          {{ story.customerName }}
        </p>
        <p v-if="story.customerWebsite && websiteHost">
          <UiArrowLink
            :to="story.customerWebsite"
            target="_blank"
          >
            {{ websiteHost }}
          </UiArrowLink>
        </p>
      </dd>
    </div>
    <div
      v-for="fact in facts"
      :key="fact.key"
      class="flex flex-col gap-3 bg-raised p-6"
    >
      <dt class="kicker">{{ fact.label }}</dt>
      <dd class="text-ink">{{ fact.value }}</dd>
    </div>
    <div
      v-for="list in lists"
      :key="list.key"
      class="flex flex-col gap-3 bg-raised p-6 sm:col-span-full"
    >
      <dt class="kicker">{{ list.label }}</dt>
      <dd>
        <ul class="flex flex-wrap gap-2">
          <li
            v-for="item in list.items"
            :key="item"
          >
            <UiBadge>{{ item }}</UiBadge>
          </li>
        </ul>
      </dd>
    </div>
  </dl>
</template>
