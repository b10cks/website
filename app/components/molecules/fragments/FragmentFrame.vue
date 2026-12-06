<script setup lang="ts">
/**
 * Window chrome around a bento fragment: a title bar over a body. `window` draws the three
 * traffic dots of a desktop app (terminals, logs), `panel` a plain settings header.
 */
withDefaults(defineProps<{ title?: string; chrome?: 'window' | 'panel' }>(), {
  chrome: 'panel',
})
</script>

<template>
  <div class="panel overflow-hidden rounded-md! text-[0.8125rem]">
    <div
      v-if="title || chrome === 'window'"
      class="flex h-9 items-center gap-3 border-b border-line px-3.5"
    >
      <span
        v-if="chrome === 'window'"
        class="flex shrink-0 gap-1.5"
        aria-hidden="true"
      >
        <i class="size-2 rounded-full bg-raised-3" />
        <i class="size-2 rounded-full bg-raised-3" />
        <i class="size-2 rounded-full bg-raised-3" />
      </span>
      <span
        v-if="title"
        class="min-w-0 truncate text-xs font-[520] text-ink-soft"
        >{{ title }}</span
      >
      <slot name="actions" />
    </div>
    <slot />
  </div>
</template>
