<script setup lang="ts">
import type { B10cksQuotesSlider } from './types/generated'

const props = defineProps<{
  block: B10cksQuotesSlider
}>()

const index = ref(0)
let intervalId: number | undefined

onMounted(() => {
  intervalId = setInterval(() => {
    index.value = (index.value + 1) % props.block.quotes.length
  }, 5000)
})

onUnmounted(() => {
  clearInterval(intervalId)
})
</script>
<template>
  <section class="content-narrow relative">
    <div class="">
      <Quote
        v-for="(quote, i) in block.quotes"
        v-show="index === i"
        :key="quote.id"
        :block="quote"
      />
    </div>
    <nav class="right-0 bottom-1 flex gap-1 pt-4 md:absolute md:pt-0">
      <button
        v-for="(item, i) in block.quotes"
        :key="item.id"
        @click="index = i"
        :class="[
          'size-7 font-mono transition-all duration-500',
          i === index ? 'text-primary' : 'cursor-pointer text-secondary hover:text-muted',
        ]"
      >
        {{ i + 1 }}
      </button>
    </nav>
  </section>
</template>
