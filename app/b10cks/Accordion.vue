<script setup lang="ts">
import type { B10cksAccordion, B10cksFaq } from '~/b10cks/types'

defineProps<{ block: B10cksAccordion }>()

const activeItems = ref<string[]>([])

const toggleItem = (item: B10cksFaq) => {
  if (activeItems.value.includes(item.id)) {
    activeItems.value = activeItems.value.filter((i) => i !== item.id)
  } else {
    activeItems.value.push(item.id)
  }
}

const isActive = (item: B10cksFaq): boolean => {
  return activeItems.value.includes(item.id)
}

const enter = (element: HTMLElement): void => {
  element.style.width = getComputedStyle(element).width
  element.style.position = 'absolute'
  element.style.visibility = 'hidden'
  element.style.height = 'auto'

  const height = getComputedStyle(element).height

  element.style.width = ''
  element.style.position = ''
  element.style.visibility = ''
  element.style.height = '0'

  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  getComputedStyle(element).height

  requestAnimationFrame(() => {
    element.style.height = height
    element.style.opacity = '1'
  })
}

const leave = (element: HTMLElement) => {
  element.style.height = getComputedStyle(element).height

  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  getComputedStyle(element).height

  requestAnimationFrame(() => {
    element.style.height = '0'
    element.style.opacity = '0'
  })
}
</script>

<template>
  <div
    v-editable="block"
    class="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14"
  >
    <h2
      v-if="block.header"
      v-editable-field="{ id: block.id, field: 'header' }"
      class="text-[clamp(32px,3.75vw,48px)] leading-[1.08] font-medium tracking-[-0.035em] text-balance whitespace-pre-line text-primary"
    >
      {{ block.header }}
    </h2>
    <div
      role="list"
      :aria-label="block.header"
    >
      <div
        v-for="item in block?.items"
        :key="item.id"
        v-editable="item"
        class="border-b border-border-strong first:border-t"
        role="listitem"
      >
        <SchemaOrgQuestion
          :question="item.question"
          :answer="item.answer"
        />
        <button
          class="flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-left"
          :aria-expanded="isActive(item)"
          :aria-controls="`accordion-${item.id}`"
          @click="toggleItem(item)"
        >
          <h3
            v-editable-field="{ id: item.id, field: 'question' }"
            class="text-base leading-[1.5] font-medium text-balance text-primary"
          >
            {{ item.question }}
          </h3>
          <span
            aria-hidden="true"
            class="shrink-0 font-mono text-xl leading-[1.2] text-accent"
            >{{ isActive(item) ? '−' : '+' }}</span
          >
        </button>
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          leave-active-class="transition-all duration-300 ease-in"
          @enter="enter"
          @leave="leave"
        >
          <div
            v-if="isActive(item)"
            :id="`accordion-${item.id}`"
            class="overflow-hidden"
          >
            <Markdown
              class="prose max-w-prose pr-7 pb-6 text-[15px] leading-[1.75]"
              :content="item.answer"
            />
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>
