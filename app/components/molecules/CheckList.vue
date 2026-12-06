<script setup lang="ts">
/** Short statements behind check marks: plan features, tour points, what every plan includes. */
withDefaults(defineProps<{ items: string[]; tone?: 'brand' | 'green' }>(), { tone: 'brand' })
</script>

<template>
  <ul class="grid gap-2.5">
    <li
      v-for="item in items"
      :key="item"
      class="flex gap-2.5"
    >
      <Icon
        name="lucide:check"
        :class="[
          'mt-[0.2em] size-[1em] shrink-0',
          tone === 'green' ? 'text-hue-green' : 'text-brand-bright',
        ]"
      />{{ item }}
    </li>
  </ul>
</template>
