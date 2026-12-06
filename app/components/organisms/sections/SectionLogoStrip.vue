<script setup lang="ts">
import type { B10cksLogoItem, B10cksLogoStrip } from '~/b10cks/types'

/**
 * Logos in a hairline grid, or in a slow marquee that pauses on hover. Icon logos share a 144 by
 * 64 box: wide wordmarks fill its width, square marks its height, so both read at a similar weight.
 */
const props = defineProps<{ block: B10cksLogoStrip }>()

const toLink = useB10cksLink()
const logos = computed(() => props.block.logos ?? [])
const marquee = computed(() => props.block.style === 'marquee')

function linkOf(logo: B10cksLogoItem) {
  return toLink(logo.link)
}

const LOGO_HEIGHT = 28

/** Intrinsic width at the rendered logo height, so the browser reserves the box before load. */
function logoWidth(logo: B10cksLogoItem) {
  const { width, height } = logo.logo?.metadata ?? {}
  return width && height ? Math.round((LOGO_HEIGHT * width) / height) : LOGO_HEIGHT * 4
}
</script>

<template>
  <PageSection
    v-editable="block"
    pad="none"
    :inset="false"
  >
    <div
      v-reveal
      class="grid items-stretch md:grid-cols-[minmax(200px,1fr)_3fr]"
    >
      <p
        v-if="block.label"
        v-editable-field="{ id: block.id, field: 'label' }"
        class="reveal-item flex items-center border-line px-[clamp(20px,4vw,56px)] py-8 text-[0.9375rem] text-balance text-ink-mute max-md:border-b md:border-r md:py-10"
      >
        {{ block.label }}
      </p>

      <div
        v-if="marquee"
        class="group/marquee mask-fade-x flex overflow-hidden py-10"
      >
        <ul
          class="flex shrink-0 animate-marquee items-center gap-16 pr-16 group-hover/marquee:[animation-play-state:paused]"
          :style="{ '--marquee-duration': `${Math.max(logos.length * 5, 30)}s` }"
        >
          <li
            v-for="(logo, i) in [...logos, ...logos]"
            :key="`${logo.id}-${i}`"
            :aria-hidden="i >= logos.length"
            class="flex shrink-0 items-center gap-2.5 text-ink-mute"
          >
            <Icon
              v-if="logo.icon"
              :name="iconName(logo.icon)"
              class="size-6"
            />
            <span class="text-lg font-[540] tracking-[-0.02em] whitespace-nowrap">{{
              logo.name
            }}</span>
          </li>
        </ul>
      </div>

      <ul
        v-else
        class="grid grid-cols-2 overflow-hidden sm:grid-cols-3"
        :class="logos.length > 3 && 'lg:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]'"
      >
        <li
          v-for="(logo, i) in logos"
          :key="logo.id"
          v-editable="logo"
          class="reveal-item group/logo relative flex min-h-28 flex-col items-center justify-center gap-2 px-6 py-8 text-ink-mute shadow-[1px_1px_0_0_var(--color-line)] transition-colors duration-500 hover:bg-raised/40 hover:text-ink"
          :style="{ '--i': i + 1 }"
        >
          <NuxtLink
            v-if="linkOf(logo)"
            :to="linkOf(logo)!.to"
            :target="linkOf(logo)!.target ?? '_blank'"
            rel="noopener"
            :aria-label="logo.name"
            class="absolute inset-0 z-1"
          />
          <NuxtImg
            v-if="logo.logo?.full_path"
            provider="ilum"
            :src="logo.logo.full_path"
            :alt="logo.name"
            :width="logoWidth(logo)"
            :height="LOGO_HEIGHT"
            class="h-7 w-auto opacity-70 grayscale invert transition-opacity duration-500 group-hover/logo:opacity-100"
            loading="lazy"
          />
          <template v-else-if="logo.icon">
            <Icon
              :name="iconName(logo.icon)"
              class="h-16! w-36! max-w-full"
              aria-hidden="true"
            />
            <span class="sr-only">{{ logo.name }}</span>
          </template>
          <span
            v-else
            class="text-[1.0625rem] font-[540] tracking-[-0.02em]"
            >{{ logo.name }}</span
          >
          <span
            v-if="logo.caption"
            class="text-xs text-ink-mute transition-colors duration-500 group-hover/logo:text-ink-soft"
            >{{ logo.caption }}</span
          >
          <Icon
            v-if="linkOf(logo)"
            name="lucide:arrow-up-right"
            class="absolute top-3 right-3 size-3.5 opacity-0 transition-all duration-300 ease-spring group-hover/logo:translate-x-0.5 group-hover/logo:-translate-y-0.5 group-hover/logo:opacity-100"
          />
        </li>
      </ul>
    </div>
  </PageSection>
</template>
