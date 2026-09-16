<script setup lang="ts">
import type { B10cksManifesto } from './types'

const props = defineProps<{ block: B10cksManifesto; isFirst?: boolean }>()

const { elRef, isVisible } = useOnceVisible()

const initial = computed(() => props.block.authorName?.trim().charAt(0).toUpperCase() ?? '')
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    :class="[
      'fx-group grid gap-10 md:gap-12',
      block.aside?.length && 'md:grid-cols-[0.75fr_1.25fr]',
    ]"
    :data-visible="isVisible"
  >
    <B10cksComponent
      v-for="panel in block.aside"
      :key="panel.id"
      :block="panel"
      class="fx-item"
    />

    <div>
      <p
        v-if="block.subheader"
        v-editable-field="{ id: block.id, field: 'subheader' }"
        class="eyebrow fx-item mb-3.5"
      >
        {{ block.subheader }}
      </p>
      <component
        :is="isFirst ? 'h1' : 'h2'"
        v-if="block.header"
        v-editable-field="{ id: block.id, field: 'header' }"
        class="fx-item text-[clamp(30px,3.75vw,48px)] leading-[1.08] font-medium tracking-[-0.04em] text-balance whitespace-pre-line text-primary"
        style="--fx-i: 1"
        >{{ block.header }}</component
      >
      <p
        v-if="block.lead"
        v-editable-field="{ id: block.id, field: 'lead' }"
        class="fx-item mt-6 text-[21px] leading-[1.4] font-medium tracking-[-0.015em] text-pretty text-primary"
        style="--fx-i: 2"
      >
        {{ block.lead }}
      </p>
      <Markdown
        v-if="block.bodytext"
        v-editable-field="{ id: block.id, field: 'bodytext' }"
        :content="block.bodytext"
        class="prose fx-item mt-5 max-w-prose text-[17px] leading-[1.7] text-pretty text-foreground [&_p+p]:mt-4"
        style="--fx-i: 3"
      />
      <p
        v-if="block.callout"
        v-editable-field="{ id: block.id, field: 'callout' }"
        class="fx-item mt-7 border-y border-border py-6 text-[22px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-primary"
        style="--fx-i: 4"
      >
        {{ block.callout }}
      </p>
      <div
        v-if="block.authorName"
        class="fx-item mt-6 flex items-center gap-3.5"
        style="--fx-i: 5"
      >
        <span
          aria-hidden="true"
          class="grid size-[38px] shrink-0 place-items-center bg-primary font-mono text-[15px] text-primary-foreground"
          >{{ initial }}</span
        >
        <div>
          <strong
            v-editable-field="{ id: block.id, field: 'authorName' }"
            class="block text-sm font-semibold text-primary"
            >{{ block.authorName }}</strong
          >
          <span
            v-if="block.authorRole"
            v-editable-field="{ id: block.id, field: 'authorRole' }"
            class="text-xs text-muted-foreground"
            >{{ block.authorRole }}</span
          >
        </div>
      </div>
    </div>
  </section>
</template>
