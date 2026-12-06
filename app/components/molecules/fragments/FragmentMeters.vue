<script setup lang="ts">
import type { B10cksFragmentMeters } from '~/b10cks/types'

/**
 * Usage against a limit, as bars or ring gauges. The tone moves from brand to amber to rose as
 * a meter fills up. Bars grow in with a transform once the fragment is in view.
 */
const props = defineProps<{ block: B10cksFragmentMeters }>()

const { t } = await useB10cksTranslations()
const { locale } = useI18n()

const TONE = {
  brand: { text: 'text-brand-bright', fill: 'bg-brand', stroke: 'var(--color-brand)' },
  amber: { text: 'text-hue-amber', fill: 'bg-hue-amber', stroke: 'var(--color-hue-amber)' },
  rose: { text: 'text-hue-rose', fill: 'bg-hue-rose', stroke: 'var(--color-hue-rose)' },
} as const

function toneOf(ratio: number): keyof typeof TONE {
  if (ratio >= 0.9) return 'rose'
  return ratio >= 0.7 ? 'amber' : 'brand'
}

const format = (n: number) => new Intl.NumberFormat(locale.value).format(n)

const meters = computed(() =>
  (props.block.rows?.rows ?? [])
    .filter((row) => row.cells.label && row.cells.max)
    .map((row) => {
      const value = row.cells.value ?? 0
      const max = row.cells.max ?? 1
      const ratio = Math.min(Math.max(value / max, 0), 1)
      return {
        id: row.id,
        label: row.cells.label,
        ratio,
        percent: Math.round(ratio * 100),
        reading: `${format(value)} / ${format(max)} ${row.cells.unit ?? ''}`.trim(),
        spoken: t('labels.fragment.meter', '{value} of {max}', {
          value: format(value),
          max: `${format(max)} ${row.cells.unit ?? ''}`.trim(),
        }),
        tone: toneOf(ratio),
      }
    })
)

const RING = 2 * Math.PI * 15
</script>

<template>
  <div v-reveal>
    <FragmentFrame :title="block.title">
      <ul
        v-if="block.style === 'gauges'"
        class="grid grid-cols-3 gap-2 p-3"
      >
        <li
          v-for="meter in meters"
          :key="meter.id"
          class="flex min-w-0 flex-col items-center gap-2 rounded-sm bg-raised-2/60 px-1.5 py-3 text-center"
        >
          <span class="relative grid size-14 place-items-center sm:size-16">
            <svg
              viewBox="0 0 36 36"
              class="absolute inset-0 -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke="oklch(1 0 0 / 9%)"
                stroke-width="3"
              />
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                :stroke="TONE[meter.tone].stroke"
                stroke-width="3"
                stroke-linecap="round"
                :stroke-dasharray="RING"
                :stroke-dashoffset="RING * (1 - meter.ratio)"
              />
            </svg>
            <span
              :class="['text-[13px] font-[560] tabular-nums', TONE[meter.tone].text]"
              aria-hidden="true"
              >{{ meter.percent }}%</span
            >
          </span>
          <span class="text-[11px] leading-tight text-ink-soft sm:text-xs">{{ meter.label }}</span>
          <span
            class="text-[11px] text-ink-faint tabular-nums"
            aria-hidden="true"
            >{{ meter.reading }}</span
          >
          <span class="sr-only">{{ meter.spoken }}</span>
        </li>
      </ul>
      <ul
        v-else
        class="grid gap-3.5 p-3.5"
      >
        <li
          v-for="(meter, i) in meters"
          :key="meter.id"
          class="grid gap-1.5"
        >
          <span class="flex items-baseline justify-between gap-3 text-xs">
            <span class="truncate text-ink-soft">{{ meter.label }}</span>
            <span
              class="shrink-0 text-ink-mute tabular-nums"
              aria-hidden="true"
              >{{ meter.reading }}</span
            >
            <span class="sr-only">{{ meter.spoken }}</span>
          </span>
          <span
            class="block h-1.5 overflow-hidden rounded-full bg-raised-3/70"
            aria-hidden="true"
          >
            <span
              :class="['bar block h-full origin-left rounded-full', TONE[meter.tone].fill]"
              :style="{ transform: `scaleX(${meter.ratio})`, '--i': i }"
            />
          </span>
        </li>
      </ul>
    </FragmentFrame>
  </div>
</template>

<style scoped>
:root[data-js] [data-reveal='out'] .bar {
  transform: scaleX(0) !important;
}

[data-reveal='in'] .bar {
  transition: transform 1.2s var(--ease-out);
  transition-delay: calc(var(--i) * 90ms + 150ms);
}
</style>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  [data-reveal] .bar {
    transition: none !important;
  }
}
</style>
