<script setup lang="ts">
import type { RichTextBlock } from '~/components/organisms/sections/SectionRichText.vue'

defineProps<{ block: RichTextBlock }>()
</script>

<template>
  <LazySectionRichText
    :block="block"
    hydrate-never
  />
</template>
