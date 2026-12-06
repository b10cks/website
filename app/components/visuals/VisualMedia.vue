<script setup lang="ts">
/**
 * Image delivery: one upload, a focal point, and the crops the CDN derives from it on request.
 * Below 28rem the crops line up in a row under the original.
 */
const { t } = await useB10cksTranslations()

/** Transformations as the image CDN takes them: a path segment plus format and quality params. */
const crops = [
  {
    ratio: '16:9',
    path: 'w_1600,h_900,c_fill',
    query: '?format=webp',
    weight: '84 KB',
    class: 'aspect-video',
  },
  {
    ratio: '1:1',
    path: 'w_600,h_600,c_fill',
    query: '?format=webp',
    weight: '31 KB',
    class: 'aspect-square',
  },
  {
    ratio: '4:5',
    path: 'w_480,h_600,c_fill',
    query: '?quality=75',
    weight: '22 KB',
    class: 'aspect-[4/5]',
  },
]
</script>

<template>
  <div
    class="grid h-full grid-rows-[1fr_auto] gap-4 p-4 @md:grid-cols-[1.15fr_1fr] @md:grid-rows-1"
  >
    <div class="flex min-h-0 flex-col gap-2">
      <div class="photo relative flex-1 overflow-hidden rounded-sm border border-line-strong">
        <span
          class="absolute top-[38%] left-[58%] grid size-6 -translate-1/2 place-items-center rounded-full border border-white/80 shadow-[0_0_0_4px_oklch(1_0_0/12%)]"
        >
          <span class="size-1 rounded-full bg-white" />
        </span>
        <span
          class="crop absolute inset-[14%_10%_22%_26%] rounded-[2px] border border-brand-bright"
        />
      </div>
      <span class="flex items-center justify-between gap-2 text-[11px] text-ink-soft">
        <span class="truncate">{{ t('visual.media.original', 'Original · 4032 × 3024') }}</span>
        <span class="shrink-0 font-mono text-ink-mute">2.1 MB</span>
      </span>
    </div>
    <div class="grid grid-cols-3 gap-3 @md:flex @md:flex-col @md:justify-center @md:gap-3">
      <div
        v-for="crop in crops"
        :key="crop.ratio"
        class="flex items-end gap-2 @md:items-center @md:gap-2.5"
      >
        <span
          :class="[
            'photo w-8 shrink-0 rounded-[3px] border border-line-strong @md:w-10',
            crop.class,
          ]"
        />
        <span class="flex min-w-0 flex-1 flex-col">
          <span class="flex items-baseline justify-between gap-2">
            <span class="text-ink">{{ crop.ratio }}</span>
            <span class="shrink-0 font-mono text-[11px] text-hue-green @max-md:hidden">{{
              crop.weight
            }}</span>
          </span>
          <span class="truncate font-mono text-[11px] text-ink-mute @max-md:hidden"
            >/{{ crop.path }}</span
          >
          <span class="truncate font-mono text-[11px] text-ink-mute @max-md:hidden">{{
            crop.query
          }}</span>
          <span class="font-mono text-[11px] text-hue-green @md:hidden">{{ crop.weight }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.photo {
  background:
    radial-gradient(circle at 60% 36%, oklch(0.86 0.09 70 / 90%) 0 6%, transparent 22%),
    radial-gradient(120% 80% at 50% 110%, oklch(0.36 0.06 250), transparent 60%),
    linear-gradient(180deg, oklch(0.42 0.08 250), oklch(0.62 0.09 40) 62%, oklch(0.28 0.04 260) 63%);
  background-size: cover;
}

.crop {
  box-shadow: 0 0 0 999px oklch(0 0 0 / 45%);
  animation: reframe 6s var(--ease-in-out) infinite;
}

@keyframes reframe {
  33% {
    inset: 20% 30% 18% 34%;
  }
  66% {
    inset: 8% 18% 30% 18%;
  }
}
</style>
