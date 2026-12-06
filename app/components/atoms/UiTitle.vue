<script setup lang="ts">
/**
 * Heading that keeps editor line breaks on wide screens and lets the browser balance them on
 * narrow ones, where forced breaks would leave orphans.
 */
withDefaults(
  defineProps<{
    text: string
    as?: 'h1' | 'h2' | 'h3'
    size?: 'display' | 'title' | 'headline'
  }>(),
  { as: 'h2', size: 'title' }
)
</script>

<template>
  <component
    :is="as"
    :class="[
      'text-ink',
      {
        display: 'text-display font-[540]',
        title: 'text-title font-[540]',
        headline: 'text-headline font-[540]',
      }[size],
    ]"
  >
    <template
      v-for="(line, i) in text.split('\n')"
      :key="i"
    >
      <br
        v-if="i > 0"
        class="max-md:hidden"
      />{{ i > 0 ? ` ${line}` : line }}
    </template>
  </component>
</template>
