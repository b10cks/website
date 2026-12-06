<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksBlogEntry } from '~/b10cks/types'
import type { Category } from '~/composables/useCategories'

/** A blog post as a card: image, date, categories, title, teaser and author or customer. */
const props = defineProps<{ entry: IBContent<B10cksBlogEntry>; categories: Category[] }>()

const { t } = await useB10cksTranslations()
const toContent = useContentPath()
const formatDate = useIntlDateFormat({ dateStyle: 'long' })
const post = computed(() => props.entry.content)
const isStory = computed(() => post.value.type === 'story')
</script>

<template>
  <article class="spotlight panel group/entry flex h-full flex-col overflow-hidden">
    <NuxtImg
      v-if="post.image"
      :src="post.image.full_path"
      :alt="post.image.data?.alt || ''"
      :width="post.image.metadata?.width"
      :height="post.image.metadata?.height"
      sizes="xs:100vw sm:50vw xl:33vw"
      loading="lazy"
      class="aspect-[3/2] w-full border-b border-line object-cover"
    />
    <div class="flex flex-1 flex-col gap-3 p-6">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-mute">
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
        <UiBadge
          v-if="isStory"
          tone="brand"
        >
          {{ t('blog.storyTag', 'Customer story') }}
        </UiBadge>
      </p>
      <ul
        v-if="categories.length"
        class="flex flex-wrap gap-2"
      >
        <li
          v-for="category in categories"
          :key="category.key"
        >
          <CategoryTag
            :label="category.label"
            :accent="category.accent"
          />
        </li>
      </ul>
      <h3 class="text-[1.125rem] leading-snug font-[540] tracking-[-0.015em] text-ink">
        <CardLink :to="toContent(entry.full_slug)">{{ post.title }}</CardLink>
      </h3>
      <p class="line-clamp-3 text-[0.9375rem] leading-relaxed text-ink-mute">
        {{ post.teaser }}
      </p>
      <p class="mt-auto flex items-center gap-2 pt-2 text-sm text-ink-mute">
        <NuxtImg
          v-if="isStory && post.customerLogo"
          :src="post.customerLogo.full_path"
          :alt="post.customerName || ''"
          height="20"
          sizes="80px"
          loading="lazy"
          class="h-5 w-auto"
        />
        <span v-if="isStory && post.customerName">{{ post.customerName }}</span>
        <span v-else-if="post.author">{{ post.author }}</span>
        <Icon
          name="lucide:arrow-right"
          class="ml-auto size-4 text-ink-faint transition-[translate,color] duration-300 ease-spring group-hover/entry:translate-x-1 group-hover/entry:text-ink"
        />
      </p>
    </div>
  </article>
</template>
