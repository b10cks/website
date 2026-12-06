<script setup lang="ts">
import type { B10cksAsset } from '~/b10cks/types'

export type VisualKey =
  | 'none'
  | 'blocks'
  | 'editor'
  | 'model'
  | 'canvas'
  | 'locales'
  | 'versions'
  | 'api'
  | 'media'
  | 'ai'
  | 'automations'

/**
 * Picks the drawn product view for a CMS `visual` value, or shows the uploaded image instead.
 * Everything here is decorative; the surrounding section carries the meaning. Each view is its
 * own chunk and never hydrates, since it has no behaviour beyond CSS. `priority` marks an image
 * above the fold as the LCP candidate.
 *
 * The stage is a size container with a fixed aspect per width band, so the views lay out for
 * the space they get (square and simplified below 28rem, 4:3 below 32rem, 16:11 above) without
 * scaling and without layout shift. `framed` off is the card variant: no panel, and the iso
 * blocks fit the same box as every other view.
 */
withDefaults(
  defineProps<{ visual?: VisualKey; image?: B10cksAsset; framed?: boolean; priority?: boolean }>(),
  { visual: 'none', framed: true, priority: false }
)
</script>

<template>
  <div
    v-if="image?.full_path"
    class="panel overflow-hidden"
  >
    <NuxtImg
      provider="ilum"
      :src="image.full_path"
      :alt="image.data?.alt ?? ''"
      :width="image.metadata?.width"
      :height="image.metadata?.height"
      sizes="xs:100vw md:50vw xl:640px"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      :preload="priority"
      class="block h-auto w-full"
    />
  </div>
  <div
    v-else-if="visual === 'blocks' && framed"
    class="relative"
    aria-hidden="true"
  >
    <div class="absolute inset-[8%] rounded-full bg-brand/10 blur-[80px]" />
    <IsoBlocks
      :floor="2"
      class="relative mx-auto max-w-[520px]"
    />
  </div>
  <div
    v-else-if="visual !== 'none'"
    :class="['@container relative', framed && 'panel overflow-hidden']"
    aria-hidden="true"
  >
    <div
      class="aspect-square w-full overflow-hidden text-[12px] leading-snug @md:aspect-[4/3] @lg:aspect-[16/11] @lg:text-[13px]"
    >
      <div
        v-if="visual === 'blocks'"
        class="grid size-full grid-cols-1 grid-rows-1 place-items-center p-[8%]"
      >
        <IsoBlocks
          :floor="1"
          class="max-h-full"
        />
      </div>
      <LazyVisualEditor
        v-else-if="visual === 'editor'"
        hydrate-never
      />
      <LazyVisualModel
        v-else-if="visual === 'model'"
        hydrate-never
      />
      <LazyVisualCanvas
        v-else-if="visual === 'canvas'"
        hydrate-never
      />
      <LazyVisualLocales
        v-else-if="visual === 'locales'"
        hydrate-never
      />
      <LazyVisualVersions
        v-else-if="visual === 'versions'"
        hydrate-never
      />
      <LazyVisualApi
        v-else-if="visual === 'api'"
        hydrate-never
      />
      <LazyVisualMedia
        v-else-if="visual === 'media'"
        hydrate-never
      />
      <LazyVisualAi
        v-else-if="visual === 'ai'"
        hydrate-never
      />
      <LazyVisualAutomations
        v-else-if="visual === 'automations'"
        hydrate-never
      />
    </div>
  </div>
</template>
