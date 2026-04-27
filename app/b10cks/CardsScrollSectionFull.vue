<script setup lang="ts">
import { useMediaQuery } from '@vueuse/core'
import type { ComponentPublicInstance } from 'vue'

import type { B10cksCardsScrollSection } from './types/generated'

const props = defineProps<{
  block: B10cksCardsScrollSection
}>()

const cards = computed(() => props.block.cards || [])
const isDesktop = useMediaQuery('(min-width: 768px)')
const isFullA = computed(() => Boolean(props.block.fullA))
const isReversed = computed(() => (props.block.orientation || 'a-b') === 'b-a')

const activeCardIndex = ref(0)
const mediaVisible = ref(true)
const cardRefs = ref<Array<HTMLElement | undefined>>([])
let animationFrameId: number | null = null

provide(
  'cardsScrollDisableParallax',
  computed(() => isDesktop.value && isFullA.value)
)

function setCardRef(index: number) {
  return (el: Element | ComponentPublicInstance | null) => {
    cardRefs.value[index] = el instanceof HTMLElement ? el : undefined
  }
}

function updateActiveCard() {
  if (!import.meta.client || !isDesktop.value || !cardRefs.value.length) return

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

  const lastCard = cardRefs.value[cardRefs.value.length - 1]
  if (lastCard) {
    mediaVisible.value = lastCard.getBoundingClientRect().bottom > 0
  }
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

watch(
  isDesktop,
  () => {
    activeCardIndex.value = 0
    queueUpdate()
  },
  { flush: 'post' }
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
    :class="['relative isolate', isFullA ? 'content-full-width overflow-x-clip' : '']"
  >
    <div
      v-if="isFullA"
      class="content-grid md:items-stretch"
    >
      <div
        :class="[
          'hidden md:block',
          isReversed ? 'md:order-2 md:col-start-7 md:col-end-13' : 'md:col-span-6',
        ]"
      >
        <div :class="['sticky top-0 flex h-screen w-full items-center']">
          <div class="relative min-h-[50svh] w-full">
            <div
              v-for="(card, index) in cards"
              :key="card.id"
              :class="[
                'absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-out will-change-[opacity] motion-reduce:transition-none',
                index === activeCardIndex ? 'opacity-100' : 'pointer-events-none opacity-0',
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

      <div
        :class="
          isReversed ? 'md:order-1 md:col-start-2 md:col-end-6' : 'md:col-start-8 md:col-end-11'
        "
      >
        <article
          v-for="(card, index) in cards"
          :key="card.id"
          :ref="setCardRef(index)"
          :class="[
            'flex min-h-screen flex-col justify-center gap-6 transition-opacity duration-500',
            index !== activeCardIndex ? 'md:opacity-50' : '',
          ]"
        >
          <div class="space-y-6 md:hidden">
            <B10cksComponent
              v-for="media in card.media"
              :key="media.id"
              :block="media"
            />
          </div>
          <div class="space-y-8">
            <B10cksComponent
              v-for="content in card.content"
              :key="content.id"
              :block="content"
            />
          </div>
        </article>
      </div>
    </div>
    <div
      v-else
      :class="['md:flex md:gap-12', isReversed ? 'md:flex-row-reverse' : '']"
    >
      <div
        :class="[
          'hidden transition-opacity duration-500 md:block md:w-6/12 md:shrink-0',
          !mediaVisible ? 'opacity-0' : '',
        ]"
      >
        <div class="sticky top-11">
          <div class="relative flex h-screen min-h-fit items-center">
            <div
              v-for="(card, index) in cards"
              :key="card.id"
              :class="[
                'absolute inset-0 flex items-center transition-opacity duration-300 ease-in-out will-change-[opacity] motion-reduce:transition-none',
                index === activeCardIndex ? 'opacity-100' : 'pointer-events-none opacity-0',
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

      <div class="md:flex-1">
        <article
          v-for="(card, index) in cards"
          :key="card.id"
          :ref="setCardRef(index)"
          :class="[
            'flex flex-col gap-6 py-8 transition-opacity duration-500 md:min-h-[50vh]',
            index !== activeCardIndex ? 'md:opacity-50' : '',
          ]"
        >
          <div class="md:hidden">
            <B10cksComponent
              v-for="media in card.media"
              :key="media.id"
              :block="media"
            />
          </div>
          <div class="space-y-8">
            <B10cksComponent
              v-for="content in card.content"
              :key="content.id"
              :block="content"
            />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
