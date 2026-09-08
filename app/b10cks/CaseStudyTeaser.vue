<script setup lang="ts">
import type { B10cksCaseStudyTeaser } from '~/b10cks/types'

const props = defineProps<{ block: B10cksCaseStudyTeaser }>()

const buildLink = useB10cksLink()
const { t } = await useB10cksTranslations()
const { elRef, isVisible } = useOnceVisible()

const isVideo = computed(() => props.block.media?.mime_type?.startsWith('video/') ?? false)
const pagerLink = computed(() => buildLink(props.block.pagerLink))

const chipRows = computed(() =>
  [
    {
      field: 'profile',
      label: t('caseStudy.companyProfile', 'Company profile'),
      chips: props.block.profile,
    },
    {
      field: 'regions',
      label: t('caseStudy.workingIn', 'Working in'),
      chips: props.block.regions,
    },
  ].filter((row) => row.chips?.length)
)
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    class="fx-group grid gap-4"
    :data-visible="isVisible"
  >
    <div class="block-grid lg:grid-cols-2">
      <div class="fx-item fx-fade flex flex-col items-start gap-6 bg-card p-8">
        <img
          v-if="block.logo"
          v-editable-field="{ id: block.id, field: 'logo' }"
          :src="block.logo.url"
          :alt="(block.logo.data?.alt as string) || ''"
          class="h-9 w-auto"
          loading="lazy"
        />
        <p
          v-if="block.category"
          v-editable-field="{ id: block.id, field: 'category' }"
          class="rounded-sm border border-border-strong px-2.5 py-1 font-mono text-xs tracking-wider text-accent-foreground uppercase"
        >
          {{ block.category }}
        </p>
        <h2
          v-editable-field="{ id: block.id, field: 'header' }"
          class="text-2xl font-semibold tracking-tight text-balance text-primary lg:text-3xl"
        >
          {{ block.header }}
        </h2>
        <NuxtLink
          v-if="buildLink(block.link)"
          v-bind="buildLink(block.link)"
          class="group/link -m-1 rounded-sm p-1 font-mono text-xs tracking-wider text-accent-foreground uppercase focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <span
            aria-hidden="true"
            class="mr-1.5 inline-block transition-transform duration-200 ease-butter group-hover/link:translate-x-0.5"
            >&#8627;</span
          >{{ t('caseStudy.readMore', 'Read more') }}
        </NuxtLink>
        <dl class="mt-auto grid gap-5 pt-4">
          <div
            v-for="row in chipRows"
            :key="row.field"
            v-editable-field="{ id: block.id, field: row.field }"
            class="grid gap-2.5"
          >
            <dt class="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              {{ row.label }}
            </dt>
            <dd class="flex flex-wrap gap-1.5">
              <span
                v-for="chip in row.chips"
                :key="chip.id"
                class="rounded-sm border border-border px-2.5 py-1 font-mono text-xs tracking-wider text-foreground uppercase"
              >
                {{ chip.label }}
              </span>
            </dd>
          </div>
        </dl>
      </div>
      <div
        class="fx-item fx-fade bg-stripes grid min-h-72 bg-background p-6 lg:p-10"
        style="--fx-i: 1"
      >
        <figure
          v-if="block.media"
          v-editable-field="{ id: block.id, field: 'media' }"
          class="grid-area-stack overflow-hidden rounded-md border border-border"
        >
          <video
            v-if="isVideo"
            :src="block.media.url"
            class="size-full object-cover"
            muted
            playsinline
            autoplay
            loop
            :aria-label="(block.media.data?.alt as string) || ''"
          />
          <NuxtImg
            v-else
            :src="block.media.full_path"
            :alt="(block.media.data?.alt as string) || ''"
            :width="block.media.metadata?.width"
            :height="block.media.metadata?.height"
            sizes="xs:100vw lg:632px"
            loading="lazy"
            class="size-full object-cover"
          />
        </figure>
      </div>
    </div>
    <div
      v-if="block.pagerLabel || pagerLink"
      class="fx-item flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border-strong bg-card px-8 py-4"
      style="--fx-i: 2"
    >
      <p
        v-editable-field="{ id: block.id, field: 'pagerLabel' }"
        class="font-mono text-xs tracking-wider text-muted-foreground uppercase"
      >
        {{ block.pagerLabel }}
      </p>
      <NuxtLink
        v-if="pagerLink"
        v-bind="pagerLink"
        class="group/pager -m-1 rounded-sm p-1 font-mono text-xs tracking-wider text-accent-foreground uppercase focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {{ t('caseStudy.nextStory', 'Next story') }}
        <Icon
          name="lucide:arrow-right"
          aria-hidden="true"
          class="align-middle transition-transform duration-200 ease-butter group-hover/pager:translate-x-0.5"
        />
      </NuxtLink>
    </div>
  </section>
</template>
