<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'

import type { B10cksAsset, B10cksProductPanel } from './types'

const props = defineProps<{ block: B10cksProductPanel }>()

const buildLink = useB10cksLink()
const { t } = await useB10cksTranslations()
const { elRef, isVisible } = useOnceVisible()

const rows = computed(() => props.block.rows ?? [])
const rowFooter = computed(() => props.block.rowFooter?.[0])
const learnMore = computed(() => buildLink(props.block.link))
const footerLink = computed(() => (rowFooter.value ? buildLink(rowFooter.value.link) : undefined))

const uid = useId()
const mediaPanelId = `${uid}-media`
const tabId = (index: number) => `${uid}-tab-${index}`

const activeRowIndex = ref(0)
const tabRefs = ref<Array<HTMLButtonElement | undefined>>([])

function setTabRef(index: number) {
  return (el: Element | ComponentPublicInstance | null) => {
    tabRefs.value[index] = el instanceof HTMLButtonElement ? el : undefined
  }
}

watch(rows, () => {
  tabRefs.value.length = rows.value.length
  if (activeRowIndex.value >= rows.value.length) {
    activeRowIndex.value = 0
  }
})

function activateRow(index: number) {
  activeRowIndex.value = index
}

function onTablistKeydown(event: KeyboardEvent) {
  const count = rows.value.length
  if (!count) return

  let next: number | null = null
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowRight':
      next = (activeRowIndex.value + 1) % count
      break
    case 'ArrowUp':
    case 'ArrowLeft':
      next = (activeRowIndex.value - 1 + count) % count
      break
    case 'Home':
      next = 0
      break
    case 'End':
      next = count - 1
      break
  }

  if (next === null) return
  event.preventDefault()
  activateRow(next)
  tabRefs.value[next]?.focus()
}

function isVideo(asset: B10cksAsset) {
  return asset.mime_type?.startsWith('video/') ?? false
}
</script>

<template>
  <article
    ref="elRef"
    v-editable="block"
    class="fx-group content-grid gap-y-10 py-16 lg:py-24"
    :data-visible="isVisible"
    :style="{ '--accent': `var(--${block.accent || 'accent-1'})` }"
  >
    <div class="fx-item rail-pad col-[content] space-y-6 lg:col-start-2 lg:col-end-8 lg:px-0">
      <p class="eyebrow gap-2.5">
        <span
          aria-hidden="true"
          class="size-2 shrink-0 bg-accent"
        />
        <span v-editable-field="{ id: block.id, field: 'label' }">{{ block.label }}</span>
        <template v-if="block.eyebrow">
          <span
            aria-hidden="true"
            class="text-border-strong"
            >/</span
          >
          <span
            v-editable-field="{ id: block.id, field: 'eyebrow' }"
            class="text-muted-foreground"
            >{{ block.eyebrow }}</span
          >
        </template>
      </p>
      <h2
        v-editable-field="{ id: block.id, field: 'header' }"
        class="text-3xl font-semibold tracking-tight text-balance text-primary lg:text-5xl"
      >
        {{ block.header }}
      </h2>
      <p
        v-if="block.bodytext"
        v-editable-field="{ id: block.id, field: 'bodytext' }"
        class="max-w-prose text-foreground"
      >
        {{ block.bodytext }}
      </p>
      <NuxtLink
        v-if="learnMore"
        v-bind="learnMore"
        class="group inline-flex items-center gap-2 font-mono text-xs tracking-wider text-accent uppercase transition-colors duration-200 hover:text-primary"
      >
        <span aria-hidden="true">↳</span>
        {{ t('productShowcase.learnMore', 'Learn more') }}
      </NuxtLink>
    </div>

    <div
      :id="mediaPanelId"
      role="tabpanel"
      tabindex="0"
      :aria-labelledby="tabId(activeRowIndex)"
      class="fx-item col-[content] lg:col-start-8 lg:[grid-column-end:content-end] lg:row-span-2 lg:row-start-1 lg:self-center"
      style="--fx-i: 1"
    >
      <div class="grid overflow-hidden border border-border bg-card">
        <div
          v-for="(row, index) in rows"
          :key="row.id"
          class="grid-area-stack transition-opacity duration-500 ease-butter will-change-[opacity] motion-reduce:transition-none"
          :class="index === activeRowIndex ? 'opacity-100' : 'pointer-events-none opacity-0'"
          :aria-hidden="index !== activeRowIndex"
        >
          <template v-if="row.media">
            <video
              v-if="isVideo(row.media)"
              :src="row.media.url"
              class="size-full object-cover"
              muted
              loop
              autoplay
              playsinline
              :aria-label="String(row.media.data?.alt ?? row.label)"
            />
            <NuxtImg
              v-else
              :src="row.media.full_path"
              :alt="String(row.media.data?.alt ?? row.label)"
              :width="row.media.metadata?.width"
              :height="row.media.metadata?.height"
              sizes="xs:100vw lg:50vw"
              loading="lazy"
              class="size-full object-cover"
            />
          </template>
        </div>
      </div>
    </div>

    <div
      class="fx-item fx-fade rail-pad col-[content] lg:col-start-2 lg:col-end-8 lg:px-0"
      style="--fx-i: 2"
    >
      <div
        role="tablist"
        aria-orientation="vertical"
        :aria-label="block.label"
        class="divide-y divide-border border-y border-border"
        @keydown="onTablistKeydown"
      >
        <button
          v-for="(row, index) in rows"
          :id="tabId(index)"
          :key="row.id"
          :ref="setTabRef(index)"
          v-editable="row"
          type="button"
          role="tab"
          :aria-selected="index === activeRowIndex"
          :aria-controls="mediaPanelId"
          :tabindex="index === activeRowIndex ? 0 : -1"
          class="flex w-full cursor-pointer items-baseline gap-4 py-4 text-left transition-opacity duration-300 ease-butter focus-visible:outline-1 focus-visible:-outline-offset-1"
          :class="index === activeRowIndex ? 'text-primary' : 'opacity-50 hover:opacity-75'"
          @click="activateRow(index)"
          @mouseenter="activateRow(index)"
          @focus="activateRow(index)"
        >
          <span
            aria-hidden="true"
            class="font-mono text-xs text-muted-foreground"
            >{{ String(index + 1).padStart(2, '0') }}</span
          >
          <span class="font-medium">{{ row.label }}</span>
        </button>
      </div>
    </div>

    <div
      v-if="rowFooter && footerLink"
      v-editable="rowFooter"
      class="fx-item fx-fade col-[content]"
      style="--fx-i: 3"
    >
      <NuxtLink
        v-bind="footerLink"
        class="group flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-border px-6 py-5 transition-colors duration-300 ease-butter hover:bg-card"
      >
        <span
          v-if="rowFooter.eyebrow"
          class="eyebrow text-muted-foreground"
          >{{ rowFooter.eyebrow }}</span
        >
        <span class="font-medium text-primary">{{ rowFooter.label }}</span>
        <Icon
          name="lucide:arrow-up-right"
          aria-hidden="true"
          class="ml-auto size-4 self-center text-accent transition-transform duration-300 ease-butter group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </NuxtLink>
    </div>
  </article>
</template>
