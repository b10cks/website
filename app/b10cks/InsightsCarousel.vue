<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksBlogEntry } from '~/composables/useBlogEntries'

import type { B10cksAsset, B10cksChangelogEntry, B10cksInsightsCarousel } from './types'

const props = defineProps<{ block: B10cksInsightsCarousel }>()

const { locale } = useI18n()
const { t } = await useB10cksTranslations()
const b10cksLink = useB10cksLink()

const source = props.block.source ?? 'blog'
const { entries } = source === 'changelog' ? await useChangelogEntries() : await useBlogEntries()
const { categoryLabel, categoryAccent } =
  source === 'changelog' ? await useChangelogCategories() : await useBlogCategories()

interface CarouselCard {
  id: string
  title: string
  image?: B10cksAsset
  categories: string[]
  path: string
}

const list = computed<Array<IBContent<B10cksBlogEntry> | IBContent<B10cksChangelogEntry>>>(
  () => entries.value ?? []
)

const cards = computed<CarouselCard[]>(() =>
  list.value.slice(0, props.block.limit || 6).map((entry) => ({
    id: entry.id,
    title: entry.content.title,
    image: entry.content.image,
    categories: entry.content.categories ?? [],
    path: `/${locale.value}/${entry.full_slug}`,
  }))
)

const viewAll = computed(() => b10cksLink(props.block.link))

const { elRef, isVisible } = useOnceVisible()
</script>

<template>
  <section
    v-if="cards.length"
    ref="elRef"
    v-editable="block"
    class="fx-group content-full-width content-grid gap-y-8"
    :data-visible="isVisible"
  >
    <div class="rail-pad fx-item col-[content] flex flex-wrap items-end justify-between gap-6">
      <div>
        <p class="eyebrow mb-5">{{ t('insights.eyebrow', 'Latest') }}</p>
        <h2
          v-editable-field="{ id: block.id, field: 'header' }"
          class="text-[26px] leading-[1.09] font-medium tracking-[-0.045em] text-balance text-primary lg:text-[33px]"
        >
          {{ block.header }}
        </h2>
      </div>
      <NuxtLink
        v-if="viewAll"
        :to="viewAll.to"
        :target="viewAll.target"
        class="group inline-flex items-center gap-4 border-b border-border-strong pb-2.5 font-mono text-xs tracking-wider text-foreground uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:text-primary"
      >
        {{ t('insights.viewAll', 'View all') }}
        <Icon
          name="lucide:arrow-up-right"
          aria-hidden="true"
          class="size-4 transition-transform duration-300 ease-butter group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </NuxtLink>
    </div>

    <div class="insights-track min-w-0 border-x border-dashed">
      <ul
        tabindex="0"
        role="group"
        :aria-label="block.header"
        class="flex snap-x snap-mandatory gap-px overflow-x-auto bg-[var(--color-line)] pr-[max(var(--grid-margin),1px)] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <li
          v-for="(card, index) in cards"
          :key="card.id"
          class="fx-item fx-fade w-[min(80vw,21rem)] shrink-0 snap-start"
          :style="{ '--fx-i': index + 1 }"
        >
          <article
            class="diagram-host group cell-link relative flex h-full flex-col bg-background transition-shadow duration-300 ease-butter focus-within:outline-1"
          >
            <div class="relative overflow-hidden border-b border-border">
              <NuxtImg
                v-if="card.image"
                :src="card.image.full_path"
                :alt="card.image.data?.alt || ''"
                :width="card.image.metadata?.width"
                :height="card.image.metadata?.height"
                sizes="xs:80vw sm:336px"
                loading="lazy"
                class="aspect-[3/2] w-full object-cover transition-transform duration-500 ease-butter group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                class="absolute top-0 left-0 border-r border-b border-border-strong bg-background px-2.5 py-1.5 font-mono text-[10px] tracking-widest text-muted-foreground uppercase"
                >{{ String(index + 1).padStart(2, '0') }}</span
              >
            </div>

            <div class="flex flex-1 flex-col gap-4 px-6 py-7">
              <ul
                v-if="card.categories.length"
                class="flex flex-wrap gap-x-4 gap-y-1"
              >
                <li
                  v-for="key in card.categories"
                  :key="key"
                  class="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-muted-foreground uppercase"
                >
                  <span
                    aria-hidden="true"
                    class="size-[5px]"
                    :style="{ background: categoryAccent(key) }"
                  />
                  {{ categoryLabel(key) }}
                </li>
              </ul>
              <h3
                class="text-lg leading-[1.3] font-medium tracking-[-0.028em] text-balance text-primary"
              >
                <NuxtLink
                  :to="card.path"
                  class="after:absolute after:inset-0 focus-visible:outline-none"
                >
                  {{ card.title }}
                </NuxtLink>
              </h3>
              <p
                class="mt-auto flex items-center justify-between pt-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase"
              >
                {{ t('insights.readMore', 'Read more') }}
                <Icon
                  name="lucide:arrow-up-right"
                  aria-hidden="true"
                  class="size-4 transition-[transform,color] duration-300 ease-butter group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                />
              </p>
            </div>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.content-grid > .insights-track {
  grid-column: content-start / content-end !important;
}
</style>
