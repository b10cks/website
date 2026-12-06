<script setup lang="ts">
import type { B10cksQuoteBlock } from '~/b10cks/types'

const props = defineProps<{ block: B10cksQuoteBlock }>()

const toLink = useB10cksLink()
const link = computed(() => toLink(props.block.link))
</script>

<template>
  <PageSection v-editable="block">
    <div
      v-reveal
      class="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16"
    >
      <div
        v-if="block.image?.full_path"
        class="reveal-item relative mx-auto w-48 md:w-64"
      >
        <div
          aria-hidden="true"
          class="absolute -inset-6 rounded-full bg-brand/10 blur-3xl"
        />
        <NuxtImg
          provider="ilum"
          :src="block.image.full_path"
          :alt="block.image.data?.alt ?? block.name"
          width="512"
          height="640"
          fit="cover"
          sizes="xs:192px md:256px"
          loading="lazy"
          class="relative aspect-[4/5] w-full rounded-lg border border-line-strong object-cover grayscale-[35%]"
        />
      </div>
      <figure class="flex flex-col gap-8">
        <svg
          viewBox="0 0 32 24"
          aria-hidden="true"
          class="reveal-item h-6 w-8 text-brand"
        >
          <path
            fill="currentColor"
            d="M0 24V14.4C0 6.13 4.4 1.33 12.4 0l1.2 3.2C9.07 4.4 6.8 7.07 6.53 11.2H12V24H0Zm19.33 0V14.4C19.33 6.13 23.73 1.33 31.73 0l1.2 3.2c-4.53 1.2-6.8 3.87-7.06 8h5.46V24H19.33Z"
          />
        </svg>
        <blockquote
          v-editable-field="{ id: block.id, field: 'quote' }"
          class="reveal-item max-w-[30ch] text-[clamp(1.625rem,1.2rem+1.6vw,2.5rem)] leading-[1.18] font-[480] tracking-[-0.025em] text-balance text-ink"
          style="--i: 1"
        >
          {{ block.quote }}
        </blockquote>
        <figcaption
          class="reveal-item flex flex-wrap items-center gap-x-6 gap-y-3"
          style="--i: 2"
        >
          <span class="flex flex-col">
            <span class="font-[540] text-ink">{{ block.name }}</span>
            <span
              v-if="block.role"
              class="text-sm text-ink-mute"
              >{{ block.role }}</span
            >
          </span>
          <UiArrowLink
            v-if="link && block.linkLabel"
            :to="link.to"
            :target="link.target"
          >
            {{ block.linkLabel }}
          </UiArrowLink>
        </figcaption>
      </figure>
    </div>
  </PageSection>
</template>
