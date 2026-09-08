<script setup lang="ts">
import type { B10cksProductTabs } from './types'
const props = defineProps<{ block: B10cksProductTabs }>()

const { elRef, isVisible } = useOnceVisible()

const tabs = computed(() => props.block.tabs ?? [])

const uid = useId()
const tabId = (index: number) => `${uid}-tab-${index}`
const panelId = (index: number) => `${uid}-panel-${index}`

const activeIndex = ref(0)
const tabRefs = ref<Array<HTMLButtonElement | undefined>>([])

function setTabRef(index: number) {
  return (el: unknown) => {
    tabRefs.value[index] = el instanceof HTMLButtonElement ? el : undefined
  }
}

watch(tabs, () => {
  tabRefs.value.length = tabs.value.length
  if (activeIndex.value >= tabs.value.length) activeIndex.value = 0
})

function onKeydown(event: KeyboardEvent) {
  const count = tabs.value.length
  if (!count) return

  const next = {
    ArrowRight: (activeIndex.value + 1) % count,
    ArrowLeft: (activeIndex.value - 1 + count) % count,
    Home: 0,
    End: count - 1,
  }[event.key]

  if (next === undefined) return
  event.preventDefault()
  activeIndex.value = next
  tabRefs.value[next]?.focus()
}
</script>

<template>
  <section
    v-if="tabs.length"
    ref="elRef"
    v-editable="block"
    class="fx-group rail-pad grid min-w-0 grid-cols-1"
    :data-visible="isVisible"
  >
    <div class="fx-item flex justify-center pt-2 pb-9">
      <div
        role="tablist"
        :aria-label="block.noteLeft || undefined"
        class="flex max-w-full overflow-x-auto"
        @keydown="onKeydown"
      >
        <button
          v-for="(tab, index) in tabs"
          :id="tabId(index)"
          :key="tab.id"
          :ref="setTabRef(index)"
          type="button"
          role="tab"
          :aria-selected="index === activeIndex"
          :aria-controls="panelId(index)"
          :tabindex="index === activeIndex ? 0 : -1"
          :style="tab.accent ? { '--accent': `var(--${tab.accent})` } : undefined"
          :class="[
            'relative flex shrink-0 cursor-pointer items-center gap-2.5 px-4 py-3.5 font-mono text-xs tracking-wider whitespace-nowrap uppercase transition-colors duration-200 ease-butter focus-visible:outline-1 focus-visible:-outline-offset-1 sm:px-[22px] sm:text-[13px]',
            'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-[var(--accent)]',
            'after:transition-[transform,background-color] after:duration-300 after:ease-butter',
            index === activeIndex
              ? 'tab-selected text-primary after:scale-x-100'
              : 'text-muted-foreground after:scale-x-0 hover:text-primary hover:after:scale-x-100 hover:after:bg-border-strong',
          ]"
          @click="activeIndex = index"
        >
          <span
            aria-hidden="true"
            :class="index === activeIndex ? 'text-accent' : 'text-muted-foreground'"
            >{{ String(index + 1).padStart(2, '0') }}</span
          >
          <span v-editable-field="{ id: tab.id, field: 'label' }">{{ tab.label }}</span>
        </button>
      </div>
    </div>

    <div
      v-for="(tab, index) in tabs"
      v-show="index === activeIndex"
      :id="panelId(index)"
      :key="tab.id"
      role="tabpanel"
      tabindex="0"
      :aria-labelledby="tabId(index)"
      class="fx-item block-panel min-w-0 bg-background p-2 pb-0 focus-visible:outline-2 focus-visible:-outline-offset-2"
      style="--fx-i: 1"
    >
      <ProductTab
        :block="tab"
        :active="index === activeIndex"
      />
    </div>

    <p
      v-if="block.noteLeft || block.noteRight"
      class="flex items-center justify-between gap-6 pt-6 font-mono text-[10px] tracking-wider text-muted-foreground uppercase"
    >
      <span v-editable-field="{ id: block.id, field: 'noteLeft' }">{{ block.noteLeft }}</span>
      <span
        v-if="block.noteRight"
        v-editable-field="{ id: block.id, field: 'noteRight' }"
        class="hidden sm:inline"
        >{{ block.noteRight }}</span
      >
    </p>
  </section>
</template>
