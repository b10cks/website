<script setup lang="ts">
import { NuxtLink } from '#components'

import type { B10cksLogoCloud } from './types'

const props = defineProps<{ block: B10cksLogoCloud; isFirst?: boolean }>()

const buildLink = useB10cksLink()
const { elRef, isVisible } = useOnceVisible()

const logos = computed(() =>
  (props.block.logos ?? []).map((logo) => ({ logo, link: buildLink(logo.link) }))
)
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    class="fx-group grid gap-10 text-center"
    :data-visible="isVisible"
  >
    <div
      v-if="block.subheader || block.header"
      class="grid justify-items-center gap-4"
    >
      <p
        v-if="block.subheader"
        v-editable-field="{ id: block.id, field: 'subheader' }"
        class="eyebrow fx-item"
      >
        {{ block.subheader }}
      </p>
      <component
        :is="isFirst ? 'h1' : 'h2'"
        v-if="block.header"
        v-editable-field="{ id: block.id, field: 'header' }"
        class="fx-item text-[26px] leading-[1.2] font-medium tracking-[-0.035em] text-balance text-primary"
        style="--fx-i: 1"
      >
        {{ block.header }}
      </component>
    </div>

    <ul
      v-if="logos.length"
      class="grid grid-cols-2 items-center gap-5 sm:gap-8 lg:grid-cols-4"
    >
      <li
        v-for="({ logo, link }, index) in logos"
        :key="logo.id"
        v-editable="logo"
        class="fx-item"
        :style="{ '--fx-i': index + 2 }"
      >
        <component
          :is="link ? NuxtLink : 'div'"
          v-bind="link"
          :title="logo.name"
          class="flex min-h-[88px] items-center justify-center text-primary opacity-75 transition-opacity duration-300 ease-butter hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <Icon
            v-if="logo.icon"
            :name="logo.icon"
            :aria-label="logo.name"
            role="img"
            class="h-12 w-auto max-w-[176px] sm:h-14"
          />
          <NuxtImg
            v-else-if="logo.image"
            :src="logo.image.full_path"
            :alt="logo.name"
            :width="logo.image.metadata?.width"
            :height="logo.image.metadata?.height"
            sizes="176px"
            loading="lazy"
            class="max-h-14 w-auto max-w-[176px] object-contain"
          />
          <span
            v-else
            class="font-semibold"
            >{{ logo.name }}</span
          >
        </component>
      </li>
    </ul>
  </section>
</template>
