<script setup lang="ts">
import type { B10cksMediaContainer } from '~/b10cks/types'

const props = defineProps<{ block: B10cksMediaContainer }>()

const ASPECT = {
  '16x9': 'aspect-[16/9]',
  '4x3': 'aspect-[4/3]',
  '1x1': 'aspect-square',
  '5x4': 'aspect-[5/4]',
  '4x5': 'aspect-[4/5]',
  '5x6': 'aspect-[5/6]',
  '3x4': 'aspect-[3/4]',
  '3x2': 'aspect-[3/2]',
} as const

const aspectClass = computed(() => ASPECT[props.block.aspectRatio] ?? ASPECT['16x9'])

const isVideo = computed(() => props.block.media?.mime_type.startsWith('video/') ?? false)

/* Two-letter mark for the placeholder plate, from the caption's first words. */
const initials = computed(() =>
  (props.block.caption ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
)

const cornerBugPosition = computed(
  () =>
    ({
      tl: 'top-0 left-0',
      tr: 'top-0 right-0',
      bl: 'bottom-0 left-0',
      br: 'right-0 bottom-0',
    })[props.block.cornerBugPosition || 'br']
)
</script>

<template>
  <figure v-editable="block">
    <!-- With media the plate keeps its drafting frame: dashed inset, eyebrow up top, caption below. -->
    <div
      v-if="block.media"
      :class="[
        'relative flex flex-col justify-between overflow-hidden border border-border-strong bg-card p-7',
        aspectClass,
      ]"
    >
      <NuxtImg
        v-if="!isVideo"
        :src="block.media.full_path"
        :alt="String(block.media.data?.alt ?? block.caption ?? '')"
        :width="block.media.metadata?.width"
        :height="block.media.metadata?.height"
        sizes="xs:100vw md:50vw xl:640px"
        loading="lazy"
        class="absolute inset-0 size-full object-cover"
      />
      <video
        v-else
        :src="block.media.url"
        class="absolute inset-0 size-full object-cover"
        muted
        playsinline
        autoplay
        :loop="block.loop"
        :aria-label="String(block.media.data?.alt ?? block.caption ?? '')"
      />
      <span
        aria-hidden="true"
        class="pointer-events-none absolute inset-3 border border-dashed border-border-strong mix-blend-luminosity"
      />
      <span
        v-if="block.eyebrow"
        v-editable-field="{ id: block.id, field: 'eyebrow' }"
        class="eyebrow relative w-fit bg-background/85 px-2 py-1 text-[9px] backdrop-blur-sm"
        >{{ block.eyebrow }}</span
      >
      <span
        v-if="block.caption || block.note"
        class="relative mt-auto block w-fit bg-background/85 px-2.5 py-2 text-primary backdrop-blur-sm"
      >
        <span v-editable-field="{ id: block.id, field: 'caption' }">{{ block.caption }}</span>
        <small
          v-if="block.note"
          v-editable-field="{ id: block.id, field: 'note' }"
          class="mt-1 block text-xs text-muted-foreground"
          >{{ block.note }}</small
        >
      </span>
      <img
        v-if="block.cornerBug?.url"
        :src="block.cornerBug.url"
        :alt="String(block.cornerBug.data?.alt ?? '')"
        :class="['absolute h-6 p-4 lg:p-8', cornerBugPosition]"
      />
    </div>

    <!-- Placeholder plate: the frame is drawn, the asset is still to come. -->
    <div
      v-else
      role="img"
      :aria-label="[block.caption, block.note].filter(Boolean).join(', ')"
      :class="[
        'wash-paper relative flex flex-col justify-between border border-border-strong bg-card p-7',
        aspectClass,
      ]"
    >
      <span
        aria-hidden="true"
        class="pointer-events-none absolute inset-3 border border-dashed border-border"
      />
      <span
        v-if="block.eyebrow"
        class="eyebrow text-[9px]"
        >{{ block.eyebrow }}</span
      >
      <strong
        aria-hidden="true"
        class="text-center text-[clamp(64px,9vw,120px)] leading-none font-medium tracking-[-0.06em] text-[var(--color-mark)]"
        >{{ initials }}</strong
      >
      <span class="block text-primary">
        {{ block.caption }}
        <small
          v-if="block.note"
          class="mt-1.5 block text-xs text-muted-foreground"
          >{{ block.note }}</small
        >
      </span>
    </div>
  </figure>
</template>
