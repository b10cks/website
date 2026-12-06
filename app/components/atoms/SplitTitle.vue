<script setup lang="ts">
/**
 * Two-tone heading: a bold lead clause in full ink, the rest of the sentence muted. Reads as one
 * heading to assistive tech.
 */
withDefaults(defineProps<{ lead: string; rest?: string; as?: 'h2' | 'h3' }>(), { as: 'h2' })
</script>

<template>
  <component
    :is="as"
    class="max-w-[30ch] text-headline font-[540] text-ink md:text-[2.5rem] md:leading-[1.1]"
  >
    {{ lead
    }}<template v-if="rest"
      >{{ ' ' }}<span class="text-ink-mute">{{ rest }}</span></template
    >
  </component>
</template>
