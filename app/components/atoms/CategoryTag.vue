<script setup lang="ts">
/** A blog or changelog category: its label behind a dot in the category accent. */
defineProps<{ label: string; accent: string }>()
</script>

<template>
  <span
    class="inline-flex h-6 items-center gap-2 rounded-xs border border-line-strong bg-raised px-2 text-xs font-[520] text-ink-soft"
  >
    <span
      aria-hidden="true"
      class="size-1.5 rounded-full"
      :style="{ background: accent }"
    />
    {{ label }}
  </span>
</template>
