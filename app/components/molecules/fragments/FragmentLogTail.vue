<script setup lang="ts">
import type { B10cksFragmentLogTail } from '~/b10cks/types'

/**
 * A live-looking log: the lines scroll up slowly and loop once the fragment is in view. The
 * motion is CSS on a doubled list, so it needs no hydration; the copy is hidden from assistive
 * tech and the log region does not announce anything.
 */
const props = defineProps<{ block: B10cksFragmentLogTail }>()

const { t } = await useB10cksTranslations()
const lines = computed(() => props.block.lines?.rows.filter((row) => row.cells.message) ?? [])

const LEVEL = {
  info: { label: 'INFO', class: 'text-ink-mute bg-raised-3/60' },
  notice: { label: 'NOTICE', class: 'text-brand-bright bg-brand/12' },
  warning: { label: 'WARN', class: 'text-hue-amber bg-hue-amber/12' },
  error: { label: 'ERROR', class: 'text-hue-rose bg-hue-rose/12' },
} as const
</script>

<template>
  <div
    v-reveal
    :style="{ '--duration': `${lines.length * 2.6}s` }"
  >
    <FragmentFrame
      :title="block.title"
      chrome="window"
    >
      <template #actions>
        <span
          class="ml-auto flex shrink-0 items-center gap-1.5 text-[11px] text-ink-mute"
          aria-hidden="true"
        >
          <span class="size-1.5 animate-pulse-soft rounded-full bg-hue-green" />
          {{ t('labels.fragment.live', 'Live') }}
        </span>
      </template>
      <div
        role="log"
        aria-live="off"
        :aria-label="block.title || t('labels.fragment.log', 'Log output')"
        class="tail relative h-[196px] overflow-hidden font-mono text-[11.5px] leading-[28px]"
      >
        <div class="track">
          <ol
            v-for="copy in 2"
            :key="copy"
            :aria-hidden="copy === 2 || undefined"
            class="px-3.5"
          >
            <li
              v-for="line in lines"
              :key="line.id"
              class="flex items-center gap-2.5 whitespace-nowrap"
            >
              <time class="shrink-0 text-ink-faint tabular-nums max-sm:hidden">{{
                line.cells.time
              }}</time>
              <span
                :class="[
                  'w-[52px] shrink-0 rounded-xs text-center text-[10px] leading-[18px] font-[600]',
                  LEVEL[line.cells.level ?? 'info'].class,
                ]"
                >{{ LEVEL[line.cells.level ?? 'info'].label }}</span
              >
              <span class="min-w-0 truncate text-ink-soft">{{ line.cells.message }}</span>
            </li>
          </ol>
        </div>
      </div>
    </FragmentFrame>
  </div>
</template>

<style scoped>
.tail {
  mask-image: linear-gradient(180deg, transparent, black 22%, black 80%, transparent);
}

[data-reveal='in'] .track {
  animation: tail var(--duration) linear infinite;
}

@keyframes tail {
  to {
    transform: translateY(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  [data-reveal] .track {
    animation: none !important;
  }
}
</style>
