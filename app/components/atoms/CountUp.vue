<script setup lang="ts">
/**
 * A figure that counts up from zero when it scrolls into view (`v-count-up` in
 * plugins/directives.ts). The rendered text is always the final value.
 */
defineProps<{ value: string }>()
</script>

<template>
  <span
    v-count-up
    class="whitespace-nowrap tabular-nums"
    >{{ value }}</span
  >
</template>
