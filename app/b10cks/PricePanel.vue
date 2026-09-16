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
    class="wash-accent fx-group flex h-full flex-col justify-center border border-border-strong p-7 md:p-10"
    :data-visible="isVisible"
    :style="block.accent ? { '--accent': `var(--${block.accent})` } : undefined"
  >
    <p
      v-if="block.eyebrow"
      v-editable-field="{ id: block.id, field: 'eyebrow' }"
      class="eyebrow fx-item"
    >
      {{ block.eyebrow }}
    </p>

    <p
      class="fx-item mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1"
      style="--fx-i: 1"
    >
      <span
        v-editable-field="{ id: block.id, field: 'price' }"
        class="text-[clamp(56px,6vw,76px)] leading-none font-medium tracking-[-0.045em] text-primary"
        >{{ block.price }}</span
      >
      <span
        v-if="block.priceNote"
        v-editable-field="{ id: block.id, field: 'priceNote' }"
        class="text-sm whitespace-nowrap text-foreground"
        >{{ block.priceNote }}</span
      >
    </p>

    <ul
      v-if="features.length"
      class="fx-item my-7 grid gap-3.5"
      style="--fx-i: 2"
    >
      <li
        v-for="feature in features"
        :key="feature"
        class="flex gap-2.5 text-[15px] leading-[1.6] text-foreground"
      >
        <Icon
          name="lucide:check"
          aria-hidden="true"
          class="mt-1 size-3.5 shrink-0 text-accent"
        />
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
      class="fx-item mt-4.5 inline-block w-fit text-[13px] text-muted-foreground transition-colors duration-200 hover:text-primary hover:underline hover:underline-offset-4"
      style="--fx-i: 4"
    >
      {{ block.linkLabel }} ↗
    </NuxtLink>
  </div>
</template>
