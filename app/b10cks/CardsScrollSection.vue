<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'

import type { B10cksCardsScrollSection } from './types/generated'

const props = defineProps<{
  block: B10cksCardsScrollSection
}>()

const cards = computed(() => props.block.cards || [])
const isReversed = computed(() => (props.block.orientation || 'a-b') === 'b-a')

const activeCardIndex = ref(0)
const cardRefs = ref<Array<HTMLElement | undefined>>([])
let animationFrameId: number | null = null

function setCardRef(index: number) {
  return (el: Element | ComponentPublicInstance | null) => {
    cardRefs.value[index] = el instanceof HTMLElement ? el : undefined
  }
}

function updateActiveCard() {
  if (!import.meta.client || !cardRefs.value.length) return

  const center = window.innerHeight / 2
  let nextIndex = 0
  let closest = Infinity

  for (const [index, el] of cardRefs.value.entries()) {
    if (!el) continue
    const rect = el.getBoundingClientRect()
    const dist = Math.abs(rect.top + rect.height / 2 - center)
    if (dist < closest) {
      closest = dist
      nextIndex = index
    }
  }

  activeCardIndex.value = nextIndex
}

function queueUpdate() {
  if (!import.meta.client || animationFrameId !== null) return
  animationFrameId = window.requestAnimationFrame(() => {
    animationFrameId = null
    updateActiveCard()
  })
}

watch(
  cards,
  async () => {
    cardRefs.value.length = cards.value.length
    activeCardIndex.value = 0
    await nextTick()
    queueUpdate()
  },
  { immediate: true, flush: 'post' }
)

onMounted(() => {
  window.addEventListener('scroll', queueUpdate, { passive: true })
  window.addEventListener('resize', queueUpdate, { passive: true })
  queueUpdate()
})

onUnmounted(() => {
  window.removeEventListener('scroll', queueUpdate)
  window.removeEventListener('resize', queueUpdate)
  if (animationFrameId !== null) {
    window.cancelAnimationFrame(animationFrameId)
    animationFrameId = null
  }
})
</script>

<template>
  <section
    v-editable="block"
    class="gap-6 md:grid md:grid-cols-12"
  >
    <div
      :class="[
        'hidden md:col-span-8 md:block lg:col-span-7',
        isReversed ? 'md:order-2 md:col-start-6 lg:col-start-7' : 'md:order-1',
      ]"
    >
      <div class="sticky top-11">
        <div class="relative flex h-screen min-h-fit items-center">
          <div
            v-for="(card, index) in cards"
            :key="card.id"
            :class="[
              'pointer-events-none absolute inset-0 flex items-center transition-opacity duration-300 ease-in-out',
              index === activeCardIndex ? 'pointer-events-auto opacity-100' : 'opacity-0',
            ]"
            :aria-hidden="index !== activeCardIndex"
          >
            <div class="w-full">
              <B10cksComponent
                v-for="media in card.media"
                :key="media.id"
                :block="media"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div :class="['md:col-span-4', isReversed ? 'md:order-1' : 'md:order-2']">
      <article
        v-for="(card, index) in cards"
        :key="card.id"
        :ref="setCardRef(index)"
        class="flex h-screen min-h-fit flex-col justify-center"
      >
        <div class="md:hidden">
          <B10cksComponent
            v-for="media in card.media"
            :key="media.id"
            :block="media"
          />
        </div>
        <div>
          <B10cksComponent
            v-for="content in card.content"
            :key="content.id"
            :block="content"
          />
        </div>
      </article>
    </div>
  </section>
</template>
