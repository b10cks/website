<script setup lang="ts">
/**
 * Eyebrow, title and lead shared by every section. Its parts reveal on scroll unless `reveal` is
 * off, as in the hero, where the heading has to paint right away.
 *
 * The eyebrow only shows above a page heading (`h1`), where it says where the reader is, or in
 * place of a missing title. Above section headings it only repeated the heading.
 */
const props = withDefaults(
  defineProps<{
    blockId: string
    eyebrow?: string
    title?: string
    lead?: string
    as?: 'h1' | 'h2'
    size?: 'display' | 'title' | 'headline'
    align?: 'start' | 'center'
    reveal?: boolean
  }>(),
  { as: 'h2', size: 'title', align: 'start', reveal: true }
)

const item = computed(() => props.reveal && 'reveal-item')
const showEyebrow = computed(() => Boolean(props.eyebrow) && (props.as === 'h1' || !props.title))
</script>

<template>
  <div
    v-reveal
    :class="[
      'flex flex-col gap-5',
      align === 'center' ? 'mx-auto items-center text-center' : 'items-start',
    ]"
  >
    <p
      v-if="showEyebrow"
      v-editable-field="{ id: blockId, field: 'eyebrow' }"
      :class="['kicker', item]"
    >
      {{ eyebrow }}
    </p>
    <UiTitle
      v-if="title"
      v-editable-field="{ id: blockId, field: 'title' }"
      :as="as"
      :size="size"
      :text="title"
      :class="['max-w-[22ch]', item]"
      style="--i: 1"
    />
    <p
      v-if="lead"
      v-editable-field="{ id: blockId, field: 'lead' }"
      :class="['max-w-[58ch] text-lead text-ink-soft', align === 'center' && 'mx-auto', item]"
      style="--i: 2"
    >
      {{ lead }}
    </p>
    <div
      v-if="$slots.default"
      :class="['mt-3 self-stretch', item]"
      style="--i: 3"
    >
      <slot />
    </div>
  </div>
</template>
