<script setup lang="ts">
import type { B10cksFragmentPrComment } from '~/b10cks/types'

/**
 * A bot comment in a review thread: who wrote it, what happened, the commit and where to go
 * next. Generic thread styling, no code host branding. Links are drawn, not live, so the card
 * link stays the only target.
 */
const props = defineProps<{ block: B10cksFragmentPrComment }>()

const { t } = await useB10cksTranslations()
const links = computed(() => props.block.links?.split('\n').filter(Boolean) ?? [])
</script>

<template>
  <FragmentFrame>
    <div
      v-if="block.thread"
      class="flex items-center gap-2 border-b border-line px-3.5 py-2.5"
    >
      <Icon
        name="lucide:git-pull-request-arrow"
        class="size-3.5 shrink-0 text-hue-green"
        aria-hidden="true"
      />
      <span class="min-w-0 truncate text-xs font-[520] text-ink-soft">{{ block.thread }}</span>
    </div>
    <article class="flex gap-3 p-3.5">
      <span
        class="grid size-7 shrink-0 place-items-center rounded-sm border border-brand/30 bg-brand/12 text-xs font-[600] text-brand-bright uppercase"
        aria-hidden="true"
        >{{ block.author.charAt(0) }}</span
      >
      <div class="grid min-w-0 flex-1 gap-2">
        <p class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span class="font-[560] text-ink">{{ block.author }}</span>
          <span
            class="rounded-xs border border-line-strong px-1.5 text-[10px] leading-4 text-ink-mute"
            >{{ t('labels.fragment.bot', 'Bot') }}</span
          >
          <span
            v-if="block.time"
            class="text-ink-faint"
            >{{ block.time }}</span
          >
        </p>
        <div class="grid gap-1.5 rounded-sm border border-line bg-raised-2/50 p-3">
          <h4
            v-if="block.heading"
            class="flex items-center gap-1.5 text-[0.8125rem] font-[560] text-ink"
          >
            <Icon
              name="lucide:circle-check"
              class="size-3.5 shrink-0 text-hue-green"
              aria-hidden="true"
            />
            {{ block.heading }}
          </h4>
          <p
            v-if="block.body"
            class="text-xs leading-relaxed text-ink-mute"
          >
            {{ block.body }}
          </p>
          <p
            v-if="block.commit"
            class="flex items-center gap-2 pt-1 text-xs text-ink-mute"
          >
            {{ t('labels.fragment.commit', 'Commit') }}
            <code
              class="rounded-xs bg-raised-3/70 px-1.5 py-px font-mono text-[11px] text-ink-soft"
              >{{ block.commit }}</code
            >
          </p>
          <ul
            v-if="links.length"
            class="flex flex-wrap gap-x-4 gap-y-1 pt-1"
          >
            <li
              v-for="link in links"
              :key="link"
              class="flex items-center gap-1 text-xs font-[520] text-brand-bright"
            >
              {{ link }}
              <Icon
                name="lucide:arrow-up-right"
                class="size-3"
                aria-hidden="true"
              />
            </li>
          </ul>
        </div>
      </div>
    </article>
  </FragmentFrame>
</template>
