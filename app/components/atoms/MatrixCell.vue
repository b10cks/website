<script setup lang="ts">
/**
 * One comparison value: a check, a dash, an add-on tag or the text as written. `labels` are the
 * translated words for the marks, passed in so a large table resolves them once.
 */
const props = defineProps<{
  value?: string
  labels: { included: string; excluded: string; addon: string }
}>()

const parsed = computed(() => matrixValue(props.value))
</script>

<template>
  <span
    v-if="parsed.kind === 'included'"
    class="inline-grid size-6 place-items-center rounded-full bg-hue-green/12 text-hue-green"
  >
    <Icon
      name="lucide:check"
      class="size-3.5"
      aria-hidden="true"
    />
    <span class="sr-only">{{ labels.included }}</span>
  </span>
  <span
    v-else-if="parsed.kind === 'excluded'"
    class="inline-grid size-6 place-items-center text-ink-faint"
  >
    <Icon
      name="lucide:minus"
      class="size-3.5"
      aria-hidden="true"
    />
    <span class="sr-only">{{ labels.excluded }}</span>
  </span>
  <span
    v-else-if="parsed.kind === 'addon'"
    class="inline-flex h-6 items-center gap-1 rounded-xs border border-hue-violet/30 bg-hue-violet/10 px-2 text-xs font-[520] text-hue-violet"
  >
    <Icon
      name="lucide:plus"
      class="size-3"
      aria-hidden="true"
    />
    {{ labels.addon }}
  </span>
  <span
    v-else-if="parsed.kind === 'text'"
    class="text-ink-soft"
    >{{ parsed.text }}</span
  >
</template>
