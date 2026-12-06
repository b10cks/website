<script setup lang="ts">
/** Quiet browser chrome around a screenshot or a drawn product view. */
defineProps<{ address?: string }>()
</script>

<template>
  <div class="panel overflow-hidden">
    <div class="flex h-9 items-center gap-3 border-b border-line bg-sunken/60 px-3.5">
      <span
        class="flex gap-1.5"
        aria-hidden="true"
      >
        <i class="size-2.5 rounded-full bg-raised-3" />
        <i class="size-2.5 rounded-full bg-raised-3" />
        <i class="size-2.5 rounded-full bg-raised-3" />
      </span>
      <span
        v-if="address"
        class="mx-auto flex h-5.5 max-w-[60%] min-w-0 items-center gap-1.5 truncate rounded-xs bg-raised px-3 text-[0.6875rem] text-ink-mute"
      >
        <Icon
          name="lucide:lock"
          class="size-2.5 shrink-0"
        />
        <span class="truncate">{{ address }}</span>
      </span>
    </div>
    <slot />
  </div>
</template>
