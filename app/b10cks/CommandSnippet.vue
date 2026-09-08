<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

import type { B10cksCommandSnippet } from './types'
const props = defineProps<{ block: B10cksCommandSnippet }>()

const { t } = await useB10cksTranslations()

const { copy: clipboardCopy, isSupported } = useClipboard()

const isPanel = computed(() => Boolean(props.block.heading))

const copied = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | undefined

async function copyCommand() {
  if (isSupported.value) {
    await clipboardCopy(props.block.command)
  } else {
    const el = document.createElement('textarea')
    el.value = props.block.command
    el.setAttribute('readonly', '')
    el.style.position = 'fixed'
    el.style.left = '-9999px'
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    el.remove()
  }
  copied.value = true
  clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    copied.value = false
  }, 2000)
}

onUnmounted(() => clearTimeout(resetTimer))
</script>

<template>
  <div
    v-if="isPanel"
    v-editable="block"
    class="block-panel mx-4 flex flex-col bg-background sm:mx-6"
    :aria-label="block.label || undefined"
  >
    <div
      class="flex items-center justify-between gap-4 border-b border-border px-5 py-4 font-mono text-[10px] tracking-wider text-foreground uppercase"
    >
      <span v-editable-field="{ id: block.id, field: 'heading' }">{{ block.heading }}</span>
      <span
        v-if="block.badge"
        class="shrink-0 border border-border-strong px-2 py-1 text-accent"
        >{{ block.badge }}</span
      >
    </div>

    <code
      class="flex scrollbar-none items-center gap-2 overflow-x-auto px-5 py-6 font-mono text-sm whitespace-nowrap"
    >
      <span
        aria-hidden="true"
        class="text-muted-foreground select-none"
        >{{ block.prefix ?? '$' }}</span
      >
      <span
        v-editable-field="{ id: block.id, field: 'command' }"
        class="text-primary"
        >{{ block.command }}</span
      >
    </code>

    <div class="flex items-center justify-between gap-4 border-t border-border px-5 py-4">
      <p
        role="status"
        aria-live="polite"
        class="font-mono text-[10px] tracking-wide text-muted-foreground"
      >
        {{ copied ? t('commandSnippet.copied', 'Copied to clipboard') : block.note }}
      </p>
      <button
        type="button"
        class="flex shrink-0 cursor-pointer items-center gap-2 border border-border-strong px-3 py-2 font-mono text-[10px] tracking-wider text-foreground uppercase transition-colors duration-300 ease-butter hover:bg-elevated hover:text-primary focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
        :aria-label="t('commandSnippet.copy', 'Copy command')"
        @click="copyCommand"
      >
        <Icon
          :name="copied ? 'lucide:check' : 'lucide:copy'"
          aria-hidden="true"
          :class="copied ? 'text-accent' : ''"
        />
        {{ t('commandSnippet.copy', 'Copy command') }}
      </button>
    </div>
  </div>

  <div
    v-else
    v-editable="block"
    class="inline-flex w-fit max-w-full items-stretch justify-self-center overflow-hidden border border-border-strong bg-card"
    :aria-label="block.label || undefined"
  >
    <code
      class="flex scrollbar-none items-center gap-2 overflow-x-auto px-4 py-2 font-mono text-sm whitespace-nowrap"
    >
      <span
        aria-hidden="true"
        class="text-muted-foreground select-none"
        >{{ block.prefix ?? '$' }}</span
      >
      <span
        v-editable-field="{ id: block.id, field: 'command' }"
        class="text-primary"
        >{{ block.command }}</span
      >
    </code>
    <button
      type="button"
      class="flex shrink-0 cursor-pointer items-center border-l border-border-strong px-3 text-muted-foreground transition-colors duration-300 ease-butter hover:bg-elevated hover:text-primary focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
      :aria-label="
        copied
          ? t('commandSnippet.copied', 'Copied to clipboard')
          : t('commandSnippet.copy', 'Copy command')
      "
      @click="copyCommand"
    >
      <Icon
        :name="copied ? 'lucide:check' : 'lucide:copy'"
        aria-hidden="true"
        :class="copied ? 'text-accent-foreground' : ''"
      />
    </button>
    <span
      aria-live="polite"
      class="sr-only"
      >{{ copied ? t('commandSnippet.copied', 'Copied to clipboard') : '' }}</span
    >
  </div>
</template>

<style scoped>
.scrollbar-none {
  scrollbar-width: none;
}
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
</style>
