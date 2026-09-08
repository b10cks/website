<script setup lang="ts">
defineProps<{ label?: string }>()
</script>

<template>
  <div class="relative">
    <span class="ob-line absolute -inset-x-2 top-0 h-px"></span>
    <span class="ob-line absolute -inset-y-2 left-0 w-px"></span>
    <span class="ob-line absolute -inset-x-2 bottom-0 h-px"></span>
    <span class="ob-line absolute -inset-y-2 right-0 w-px"></span>
    <slot />
    <div
      v-if="label"
      aria-hidden="true"
      class="absolute -bottom-4 left-1 font-mono text-[10px] text-muted-foreground"
    >
      {{ label }}
    </div>
  </div>
</template>

<style scoped>
.ob-line {
  background-color: var(--ob-ink, var(--color-secondary));
  transition: background-color 0.3s var(--ease-butter);
}
</style>
