<script setup lang="ts">
import type { B10cksProductTabs } from './types'
const props = defineProps<{ block: B10cksProductTabs }>()

const { elRef, isVisible } = useOnceVisible()

const tabs = computed(() => props.block.tabs ?? [])
const isWindow = computed(() => props.block.style === 'window')

/** A single media needs no switcher, so the tab bar and its ARIA wiring drop out entirely. */
const hasTabBar = computed(() => tabs.value.length > 1)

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
    class="fx-group grid min-w-0 grid-cols-1"
    :data-visible="isVisible"
  >
    <!-- The window is always a dark app frame, whatever the page scheme: it holds screenshots. -->
    <div
      :class="
        isWindow
          ? 'tone-deep fx-item overflow-hidden rounded-t-[4px] border border-b-0 border-border bg-background text-foreground shadow-[0_16px_48px_rgb(0_0_0/0.12)]'
          : 'contents'
      "
    >
      <div
        v-if="isWindow"
        class="flex items-center justify-between gap-4 border-b border-border bg-card px-3.5 py-2.5 font-mono text-[10px] tracking-wider text-muted-foreground/70 uppercase"
      >
        <span
          aria-hidden="true"
          class="flex shrink-0 gap-1.5 opacity-40"
        >
          <i class="size-[7px] rounded-full bg-current" />
          <i class="size-[7px] rounded-full bg-current" />
          <i class="size-[7px] rounded-full bg-current" />
        </span>
        <span
          v-if="block.windowTitle"
          v-editable-field="{ id: block.id, field: 'windowTitle' }"
          class="min-w-0 flex-1 truncate"
          >{{ block.windowTitle }}</span
        >
        <span
          v-if="block.windowStatus"
          v-editable-field="{ id: block.id, field: 'windowStatus' }"
          class="hidden shrink-0 items-center gap-2 before:size-1.5 before:rounded-full before:bg-[var(--accent-2)] before:opacity-70 before:content-[''] sm:flex"
          >{{ block.windowStatus }}</span
        >
      </div>

      <div
        v-if="hasTabBar"
        :class="isWindow ? 'flex border-b border-border' : 'fx-item flex justify-center pt-2 pb-9'"
      >
        <div
          role="tablist"
          :aria-label="block.noteLeft || block.windowTitle || undefined"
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
        :key="tab.id"
        v-bind="
          hasTabBar
            ? {
                id: panelId(index),
                role: 'tabpanel',
                tabindex: 0,
                'aria-labelledby': tabId(index),
              }
            : {}
        "
        :class="[
          'min-w-0 focus-visible:outline-2 focus-visible:-outline-offset-2',
          !isWindow && 'fx-item block-panel bg-background p-2 pb-0',
        ]"
        style="--fx-i: 1"
      >
        <ProductTab
          :block="tab"
          :active="index === activeIndex"
          :window="isWindow"
        />
      </div>
    </div>

    <p
      v-if="!isWindow && (block.noteLeft || block.noteRight)"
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
