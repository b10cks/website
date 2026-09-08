<script setup lang="ts">
import { NuxtLink } from '#components'
import type { B10cksIntegrationsPanel } from '~/b10cks/types'

const props = defineProps<{ block: B10cksIntegrationsPanel }>()

const buildLink = useB10cksLink()
const { elRef, isVisible } = useOnceVisible()

const logos = computed(() => props.block.logos ?? [])

const marqueeStyle = computed(() => ({
  '--marquee-duration': `${Math.max(logos.value.length * 4, 20)}s`,
}))
const cellOffset = (index: number) => `${((index % 3) - 1) * 6}px`
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    class="fx-group content-full-width border-y border-border-strong bg-card"
    :data-visible="isVisible"
  >
    <div class="mx-auto grid max-w-(--content-max-width) gap-12 px-6 py-20 lg:py-28">
      <div class="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <p
          v-if="block.eyebrow"
          v-editable-field="{ id: block.id, field: 'eyebrow' }"
          class="eyebrow fx-item"
        >
          {{ block.eyebrow }}
        </p>
        <h2
          v-editable-field="{ id: block.id, field: 'header' }"
          class="fx-item text-3xl font-semibold tracking-tight text-balance text-primary lg:text-4xl"
          style="--fx-i: 1"
        >
          {{ block.header }}
        </h2>
        <p
          v-if="block.intro"
          v-editable-field="{ id: block.id, field: 'intro' }"
          class="fx-item max-w-prose text-muted-foreground"
          style="--fx-i: 2"
        >
          {{ block.intro }}
        </p>
        <div
          v-if="block.action?.length"
          v-editable-field="{ id: block.id, field: 'action' }"
          class="fx-item mt-2"
          style="--fx-i: 3"
        >
          <B10cksComponent
            v-for="action in block.action"
            :key="action.id"
            :block="action"
          />
        </div>
      </div>

      <div
        v-editable-field="{ id: block.id, field: 'logos' }"
        class="marquee fx-item relative overflow-hidden py-3"
        style="--fx-i: 4"
        :style="marqueeStyle"
      >
        <div class="marquee-track flex w-max">
          <ul
            v-for="copy in 2"
            :key="copy"
            class="marquee-list flex pr-4"
            :aria-hidden="copy === 2 || undefined"
          >
            <li
              v-for="(logo, index) in logos"
              :key="logo.id"
              class="marquee-cell mr-4"
              :style="{ transform: `translateY(${cellOffset(index)})` }"
            >
              <component
                :is="buildLink(logo.link) ? NuxtLink : 'div'"
                v-bind="buildLink(logo.link) ?? {}"
                :tabindex="copy === 2 && buildLink(logo.link) ? -1 : undefined"
                class="flex h-20 w-36 items-center justify-center rounded-md border border-border-strong bg-background px-6 transition-colors duration-200 ease-butter hover:bg-elevated focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                :aria-label="logo.name"
              >
                <NuxtImg
                  :src="logo.image.full_path"
                  :alt="logo.name"
                  :width="logo.image.metadata?.width"
                  :height="logo.image.metadata?.height"
                  sizes="144px"
                  loading="lazy"
                  class="max-h-9 w-auto max-w-full"
                />
              </component>
            </li>
          </ul>
        </div>
      </div>

      <ul
        v-if="block.categories?.length"
        v-editable-field="{ id: block.id, field: 'categories' }"
        class="fx-item mx-auto flex w-fit max-w-full flex-wrap justify-center divide-x divide-border-strong overflow-hidden rounded-md border border-border-strong"
        style="--fx-i: 5"
      >
        <li
          v-for="category in block.categories"
          :key="category.id"
          class="bg-background px-4 py-2 font-mono text-xs tracking-wider text-muted-foreground uppercase"
        >
          {{ category.label }}
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
@keyframes marquee-scroll {
  to {
    transform: translateX(-50%);
  }
}

.marquee {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);
}

.marquee-track {
  animation: marquee-scroll var(--marquee-duration, 40s) linear infinite;
}

.marquee:hover .marquee-track,
.marquee:focus-within .marquee-track {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .marquee {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .marquee-track {
    animation: none;
    width: 100%;
  }

  .marquee-list {
    flex-wrap: wrap;
    justify-content: center;
    width: 100%;
    padding-right: 0;
  }

  .marquee-list[aria-hidden='true'] {
    display: none;
  }

  .marquee-cell {
    transform: none !important;
    margin-bottom: 1rem;
  }
}
</style>
