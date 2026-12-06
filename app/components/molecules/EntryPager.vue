<script setup lang="ts">
export interface PagerLink {
  title: string
  to: string
}

/** Links to the older and newer neighbour of a blog post or changelog entry. */
defineProps<{
  older?: PagerLink
  newer?: PagerLink
  label: string
  olderLabel: string
  newerLabel: string
}>()
</script>

<template>
  <nav
    :aria-label="label"
    class="grid gap-4 md:grid-cols-2"
  >
    <div
      v-if="older"
      class="spotlight panel flex flex-col gap-2 p-6"
    >
      <p class="flex items-center gap-1.5 text-sm text-ink-mute">
        <Icon
          name="lucide:arrow-left"
          class="size-3.5"
        />
        {{ olderLabel }}
      </p>
      <p class="text-[1.125rem] leading-snug font-[540] tracking-[-0.015em] text-ink">
        <CardLink :to="older.to">{{ older.title }}</CardLink>
      </p>
    </div>
    <div
      v-if="newer"
      class="spotlight panel flex flex-col gap-2 p-6 text-right md:col-start-2"
    >
      <p class="flex items-center justify-end gap-1.5 text-sm text-ink-mute">
        {{ newerLabel }}
        <Icon
          name="lucide:arrow-right"
          class="size-3.5"
        />
      </p>
      <p class="text-[1.125rem] leading-snug font-[540] tracking-[-0.015em] text-ink">
        <CardLink :to="newer.to">{{ newer.title }}</CardLink>
      </p>
    </div>
  </nav>
</template>
