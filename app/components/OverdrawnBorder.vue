<script setup lang="ts">
const props = defineProps<{ label?: string }>()
</script>

<template>
  <div class="relative">
    <span class="absolute -inset-x-2 top-0 h-px bg-secondary"></span>
    <span class="absolute -inset-y-2 left-0 w-px bg-secondary"></span>
    <span class="absolute -inset-x-2 bottom-0 h-px bg-secondary"></span>
    <span class="absolute -inset-y-2 right-0 w-px bg-secondary"></span>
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
