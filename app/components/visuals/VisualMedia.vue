<script setup lang="ts">
/** Image delivery: one upload, a focal point, and the crops the CDN derives from it on request. */
const { t } = await useB10cksTranslations()

const crops = [
  { ratio: '16:9', size: 'w=1600', class: 'aspect-video' },
  { ratio: '1:1', size: 'w=600', class: 'aspect-square' },
  { ratio: '4:5', size: 'w=480', class: 'aspect-[4/5]' },
]
</script>

<template>
  <div class="grid h-full grid-cols-[1.15fr_1fr] gap-4 p-4 text-[10px]">
    <div class="flex flex-col gap-2">
      <div class="photo relative flex-1 overflow-hidden rounded-sm border border-line-strong">
        <span class="absolute top-[38%] left-[58%] grid size-6 -translate-1/2 place-items-center rounded-full border border-white/80 shadow-[0_0_0_4px_oklch(1_0_0/12%)]">
          <span class="size-1 rounded-full bg-white" />
        </span>
        <span class="crop absolute inset-[14%_10%_22%_26%] rounded-[2px] border border-brand-bright" />
      </div>
      <span class="flex items-center justify-between text-ink-mute">
        <span>{{ t('visual.media.original', 'Original · 4032 × 3024') }}</span>
        <span class="font-mono text-ink-faint">2.1 MB</span>
      </span>
    </div>
    <div class="flex flex-col justify-center gap-2.5">
      <div
        v-for="(crop, i) in crops"
        :key="crop.ratio"
        class="flex items-center gap-2.5"
      >
        <span :class="['photo w-10 shrink-0 rounded-[3px] border border-line-strong', crop.class]" />
        <span class="flex min-w-0 flex-col">
          <span class="text-ink-soft">{{ crop.ratio }}</span>
          <span class="truncate font-mono text-[9px] text-ink-faint">?{{ crop.size }}&amp;fm=avif</span>
        </span>
        <span
          class="ml-auto font-mono text-[9px] text-hue-green"
          :style="{ opacity: 1 - i * 0.15 }"
          >{{ ['84 KB', '31 KB', '22 KB'][i] }}</span
        >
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
