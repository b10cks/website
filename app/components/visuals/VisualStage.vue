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
 * Everything here is decorative; the surrounding section carries the meaning.
 */
const props = withDefaults(
  defineProps<{ visual?: VisualKey; image?: B10cksAsset; framed?: boolean }>(),
  { visual: 'none', framed: true }
)

const views = {
  editor: resolveComponent('VisualEditor'),
  model: resolveComponent('VisualModel'),
  canvas: resolveComponent('VisualCanvas'),
  locales: resolveComponent('VisualLocales'),
  versions: resolveComponent('VisualVersions'),
  api: resolveComponent('VisualApi'),
  media: resolveComponent('VisualMedia'),
  ai: resolveComponent('VisualAi'),
  automations: resolveComponent('VisualAutomations'),
}

const view = computed(() =>
  props.visual === 'none' || props.visual === 'blocks' ? null : views[props.visual]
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
      loading="lazy"
      class="block h-auto w-full"
    />
  </div>
  <div
    v-else-if="visual === 'blocks'"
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
    v-else-if="view"
    :class="['relative', framed && 'panel overflow-hidden']"
    aria-hidden="true"
  >
    <div class="aspect-[16/11] w-full">
      <component :is="view" />
    </div>
  </div>
</template>
