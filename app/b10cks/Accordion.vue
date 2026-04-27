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
    class="grid gap-4 md:grid-cols-2"
  >
    <div class="md:sticky md:top-20 md:col-span-1 md:mb-0 md:h-fit">
      <h2
        v-editable-field="{ id: block.id, field: 'header' }"
        class="font-mono text-sm text-pretty text-accent uppercase"
      >
        {{ block.header }}
      </h2>
    </div>
    <div
      role="list"
      :aria-label="block.header"
    >
      <div
        v-for="(item, index) in block?.items"
        :key="index"
        v-editable="item"
        class="border-b"
        role="listitem"
      >
        <SchemaOrgQuestion
          :question="item.question"
          :answer="item.answer"
        />
        <button
          class="flex w-full cursor-pointer items-center py-6"
          :aria-expanded="isActive(item)"
          :aria-controls="`accordion-${item.id}`"
          @click="toggleItem(item)"
        >
          <h3
            v-editable-field="{ id: item.id, field: 'question' }"
            class="text-left font-semibold text-balance text-primary"
          >
            {{ item.question }}
          </h3>
          <Icon
            name="lucide:chevron-down"
            class="ml-auto size-6 transition-transform duration-300 ease-in-out"
            :class="{ 'rotate-180': isActive(item) }"
            aria-hidden="true"
          />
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
              class="prose max-w-prose pb-6"
              :content="item.answer"
            />
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>
