<script setup lang="ts">
defineProps<{ label: string; accent: string }>()
</script>

<template>
  <span
    class="inline-flex items-center gap-2 rounded-md border border-border px-3 py-1.5 font-mono text-xs tracking-wider text-muted-foreground uppercase"
  >
    <span
      aria-hidden="true"
      class="size-2 rounded-full"
      :style="{ background: accent }"
    />
    {{ label }}
  </span>
</template>
