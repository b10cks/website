<script setup lang="ts">
/** Eyebrow, title and lead shared by every section. Reveals itself on scroll. */
withDefaults(
  defineProps<{
    blockId: string
    eyebrow?: string
    title?: string
    lead?: string
    as?: 'h1' | 'h2'
    size?: 'display' | 'title' | 'headline'
    align?: 'start' | 'center'
  }>(),
  { as: 'h2', size: 'title', align: 'start' }
)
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
      v-if="eyebrow"
      v-editable-field="{ id: blockId, field: 'eyebrow' }"
      class="kicker reveal-item"
    >
      {{ eyebrow }}
    </p>
    <UiTitle
      v-if="title"
      v-editable-field="{ id: blockId, field: 'title' }"
      :as="as"
      :size="size"
      :text="title"
      class="reveal-item max-w-[22ch]"
      style="--i: 1"
    />
    <p
      v-if="lead"
      v-editable-field="{ id: blockId, field: 'lead' }"
      :class="['reveal-item max-w-[58ch] text-lead text-ink-soft', align === 'center' && 'mx-auto']"
      style="--i: 2"
    >
      {{ lead }}
    </p>
    <div
      v-if="$slots.default"
      class="reveal-item mt-3"
      style="--i: 3"
    >
      <slot />
    </div>
  </div>
</template>
