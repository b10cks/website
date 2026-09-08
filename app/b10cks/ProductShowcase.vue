<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'

import ProductPanel from './ProductPanel.vue'
import type { B10cksProductShowcase } from './types'

const props = defineProps<{ block: B10cksProductShowcase }>()

const { t } = await useB10cksTranslations()

const panels = computed(() => props.block.panels ?? [])
const isSticky = computed(() => props.block.sticky !== false)

const activePanelIndex = ref(0)
const panelRefs = ref<Array<HTMLElement | undefined>>([])
let observer: IntersectionObserver | null = null

function setPanelRef(index: number) {
  return (el: Element | ComponentPublicInstance | null) => {
    panelRefs.value[index] = el instanceof HTMLElement ? el : undefined
  }
}

function observePanels() {
  observer?.disconnect()
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const index = panelRefs.value.indexOf(entry.target as HTMLElement)
        if (index !== -1) activePanelIndex.value = index
      }
    },
    { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
  )
  for (const el of panelRefs.value) {
    if (el) observer.observe(el)
  }
}

watch(
  panels,
  async () => {
    panelRefs.value.length = panels.value.length
    if (activePanelIndex.value >= panels.value.length) activePanelIndex.value = 0
    if (!import.meta.client) return
    await nextTick()
    observePanels()
  },
  { flush: 'post' }
)

onMounted(observePanels)

onUnmounted(() => {
  observer?.disconnect()
  observer = null
})

function scrollToPanel(index: number) {
  const el = panelRefs.value[index]
  if (!el) return
  activePanelIndex.value = index
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}
</script>

<template>
  <section
    v-editable="block"
    class="content-full-width"
  >
    <nav
      :aria-label="t('productShowcase.nav', 'Products')"
      :class="['border-y border-border', isSticky ? 'sticky top-14 z-30' : '']"
    >
      <div class="content-grid">
        <div class="col-[content] -my-px flex overflow-x-auto bg-background/90 backdrop-blur">
          <button
            v-for="(panel, index) in panels"
            :key="panel.id"
            type="button"
            :aria-current="index === activePanelIndex ? 'true' : undefined"
            :style="{ '--accent': `var(--${panel.accent || 'accent-1'})` }"
            :class="[
              'relative flex shrink-0 cursor-pointer items-center gap-2 border-r border-border px-5 py-3 font-mono text-xs tracking-wider whitespace-nowrap uppercase transition-colors duration-200 ease-butter first:border-l focus-visible:outline-1 focus-visible:-outline-offset-1',
              'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:transition-colors after:duration-200',
              index === activePanelIndex
                ? 'text-primary after:bg-[var(--accent)]'
                : 'text-muted-foreground after:bg-transparent hover:text-foreground hover:after:bg-border-strong',
            ]"
            @click="scrollToPanel(index)"
          >
            <Icon
              v-if="panel.icon"
              :name="`lucide:${panel.icon}`"
              aria-hidden="true"
              :class="index === activePanelIndex ? 'text-accent' : ''"
            />
            {{ panel.label }}
          </button>
        </div>
      </div>
    </nav>

    <div
      v-for="(panel, index) in panels"
      :key="panel.id"
      :ref="setPanelRef(index)"
      class="scroll-mt-28 border-b border-border last:border-b-0"
    >
      <ProductPanel :block="panel" />
    </div>
  </section>
</template>
