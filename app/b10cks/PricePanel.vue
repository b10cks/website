<script setup lang="ts">
import type { B10cksPricePanel } from './types'
const props = defineProps<{ block: B10cksPricePanel }>()

const buildLink = useB10cksLink()
const { elRef, isVisible } = useOnceVisible()

const link = computed(() => buildLink(props.block.link))

const features = computed(() =>
  (props.block.features ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
)
</script>

<template>
  <div
    ref="elRef"
    v-editable="block"
    class="wash-accent fx-group relative flex h-full flex-col justify-center border border-border-strong px-[var(--rail-pad)] py-[var(--section-space)] md:border-0 md:border-l"
    :data-visible="isVisible"
    :style="block.accent ? { '--accent': `var(--${block.accent})` } : undefined"
  >
    <div
      aria-hidden="true"
      class="bg-stripes absolute inset-y-0 right-0 w-3 border-l border-border"
    />

    <p
      v-if="block.eyebrow"
      v-editable-field="{ id: block.id, field: 'eyebrow' }"
      class="eyebrow fx-item"
    >
      {{ block.eyebrow }}
    </p>

    <p
      class="fx-item mt-8 mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1"
      style="--fx-i: 1"
    >
      <span
        v-editable-field="{ id: block.id, field: 'price' }"
        class="text-6xl leading-[1.05] font-medium tracking-[-0.055em] text-primary lg:text-[88px]"
        >{{ block.price }}</span
      >
      <span
        v-if="block.priceNote"
        v-editable-field="{ id: block.id, field: 'priceNote' }"
        class="font-mono text-xs text-foreground sm:text-[13px]"
        >{{ block.priceNote }}</span
      >
    </p>

    <ul
      v-if="features.length"
      class="fx-item mb-8 grid"
      style="--fx-i: 2"
    >
      <li
        v-for="feature in features"
        :key="feature"
        class="flex gap-3 py-[9px] text-sm leading-[1.6] text-foreground sm:text-[15px]"
      >
        <span
          aria-hidden="true"
          class="font-mono text-accent"
          >+</span
        >
        {{ feature }}
      </li>
    </ul>

    <div
      v-if="block.actions?.length"
      class="fx-item flex flex-wrap gap-3 [&>*:first-child]:flex-1"
      style="--fx-i: 3"
    >
      <B10cksComponent
        v-for="action in block.actions"
        :key="action.id"
        :block="action"
      />
    </div>

    <NuxtLink
      v-if="link && block.linkLabel"
      v-bind="link"
      class="fx-item mt-6 block text-center font-mono text-xs tracking-wider text-muted-foreground uppercase transition-colors duration-200 hover:text-primary sm:text-[13px]"
      style="--fx-i: 4"
    >
      {{ block.linkLabel }}
      <span aria-hidden="true">↗</span>
    </NuxtLink>
  </div>
</template>
