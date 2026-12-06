<script setup lang="ts">
import type { B10cksUpdatesFeed } from '~/b10cks/types'

const props = defineProps<{ block: B10cksUpdatesFeed }>()

const { locale } = useI18n()
const { entries } = await useChangelogEntries()
const { categoryLabel } = await useChangelogCategories()
const formatDate = useIntlDateFormat({ dateStyle: 'medium' })
const toLink = useB10cksLink()

const latest = computed(() => (entries.value ?? []).slice(0, props.block.limit ?? 3))
const link = computed(() => toLink(props.block.link))
</script>

<template>
  <PageSection v-editable="block">
    <div class="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
      <SectionIntro
        :block-id="block.id"
        :eyebrow="block.eyebrow"
        :title="block.title"
      />
      <UiArrowLink
        v-if="link && block.linkLabel"
        :to="link.to"
      >
        {{ block.linkLabel }}
      </UiArrowLink>
    </div>
    <ol
      v-reveal
      class="grid gap-4 md:grid-cols-3"
    >
      <li
        v-for="(entry, i) in latest"
        :key="entry.id"
        v-spotlight
        class="spotlight panel reveal-item group/entry flex flex-col gap-4 p-6"
        :style="{ '--i': i }"
      >
        <span class="flex items-center gap-3 text-sm text-ink-mute">
          <time :datetime="entry.content.date">{{ formatDate(entry.content.date) }}</time>
          <span
            v-if="entry.content.categories?.[0]"
            class="text-ink-faint"
            >·</span
          >
          <span v-if="entry.content.categories?.[0]">{{
            categoryLabel(entry.content.categories[0])
          }}</span>
        </span>
        <h3 class="text-[1.125rem] leading-snug font-[540] tracking-[-0.015em] text-ink">
          <NuxtLink
            :to="contentPath(locale, entry.full_slug)"
            class="after:absolute after:inset-0 after:z-2 focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-brand"
            >{{ entry.content.title }}</NuxtLink
          >
        </h3>
        <p class="line-clamp-3 text-[0.9375rem] leading-relaxed text-ink-mute">
          {{ entry.content.teaser }}
        </p>
        <Icon
          name="lucide:arrow-right"
          class="mt-auto size-4 self-end text-ink-faint transition-all duration-300 ease-spring group-hover/entry:translate-x-1 group-hover/entry:text-ink"
        />
      </li>
    </ol>
  </PageSection>
</template>
