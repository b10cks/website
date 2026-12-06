<script setup lang="ts">
import type { B10cksCodeTab } from '~/b10cks/types'

/**
 * Tabbed editor window with server-highlighted code and a copy button per file. The code area is
 * as tall as the longest file, between 8 and 20 lines, so switching tabs never changes the height.
 */
const props = defineProps<{ files: B10cksCodeTab[] }>()

const rows = computed(() =>
  Math.min(Math.max(...props.files.map((file) => file.code.trimEnd().split('\n').length), 8), 20)
)

const { t } = await useB10cksTranslations()
const active = ref(0)
const current = computed(() => props.files[active.value] ?? props.files[0])
const tabId = useId()

const { locale } = useI18n()

/** Keyed by locale too: tab ids are the same in every language, their code is not. */
const { data: highlighted } = await useAsyncData(
  `code-${locale.value}-${props.files.map((file) => file.id).join('-')}`,
  () =>
    Promise.all(
      props.files.map((file) =>
        $fetch<{ html: string }>('/api/highlight', {
          method: 'POST',
          body: { code: file.code, language: file.language ?? 'ts' },
        }).then((result) => result.html)
      )
    ),
  { default: () => [] as string[] }
)

const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined
async function copy() {
  if (!current.value) return
  await navigator.clipboard.writeText(current.value.code)
  copied.value = true
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => (copied.value = false), 1600)
}
onBeforeUnmount(() => clearTimeout(copiedTimer))

function onKeydown(event: KeyboardEvent) {
  const last = props.files.length - 1
  const next =
    event.key === 'ArrowRight'
      ? active.value === last
        ? 0
        : active.value + 1
      : event.key === 'ArrowLeft'
        ? active.value === 0
          ? last
          : active.value - 1
        : null
  if (next === null) return
  event.preventDefault()
  active.value = next
  document.getElementById(`${tabId}-tab-${next}`)?.focus()
}
</script>

<template>
  <div class="panel overflow-hidden">
    <div class="flex h-11 items-center border-b border-line pr-1.5 pl-4">
      <span
        class="mr-4 flex gap-1.5"
        aria-hidden="true"
      >
        <i class="size-2.5 rounded-full bg-raised-3" />
        <i class="size-2.5 rounded-full bg-raised-3" />
        <i class="size-2.5 rounded-full bg-raised-3" />
      </span>
      <div
        role="tablist"
        class="scroll-cue mr-1 -mb-px flex min-w-0 [scrollbar-width:none] gap-1 self-stretch overflow-x-auto"
        @keydown="onKeydown"
      >
        <button
          v-for="(file, i) in files"
          :id="`${tabId}-tab-${i}`"
          :key="file.id"
          v-editable="file"
          role="tab"
          type="button"
          :tabindex="i === active ? 0 : -1"
          :aria-selected="i === active"
          :aria-controls="`${tabId}-panel`"
          :class="[
            'relative shrink-0 cursor-pointer px-3 font-mono text-xs transition-colors duration-200',
            i === active ? 'text-ink' : 'text-ink-mute hover:text-ink-soft',
          ]"
          @click="active = i"
        >
          {{ file.filename || file.label }}
          <span
            :class="[
              'absolute inset-x-3 bottom-0 h-px bg-brand transition-transform duration-300 ease-out',
              i === active ? 'scale-x-100' : 'scale-x-0',
            ]"
          />
        </button>
      </div>
      <button
        type="button"
        class="ml-auto grid size-8 shrink-0 cursor-pointer place-items-center rounded-sm text-ink-mute transition-colors hover:bg-raised-2 hover:text-ink"
        :aria-label="copied ? t('actions.copied', 'Copied') : t('actions.copy_code', 'Copy code')"
        @click="copy"
      >
        <Icon
          :name="copied ? 'lucide:check' : 'lucide:copy'"
          :class="['size-3.5', copied && 'text-hue-green']"
        />
      </button>
    </div>
    <div
      :id="`${tabId}-panel`"
      role="tabpanel"
      :aria-labelledby="`${tabId}-tab-${active}`"
      class="code scroll-cue [scrollbar-width:thin] [scrollbar-color:var(--color-line-bright)_transparent] overflow-auto px-5 py-4"
      :style="{ height: `calc(${rows} * 1.75em + 2rem)` }"
      tabindex="0"
    >
      <div
        v-if="highlighted[active]"
        v-html="highlighted[active]"
      />
      <pre v-else><code>{{ current?.code }}</code></pre>
    </div>
  </div>
</template>
