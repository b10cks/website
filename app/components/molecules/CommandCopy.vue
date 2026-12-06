<script setup lang="ts">
/** A shell command with a copy button that confirms with a check mark. */
const props = defineProps<{ command: string; caption?: string }>()

const { t } = await useB10cksTranslations()
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  await navigator.clipboard.writeText(props.command)
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 1800)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="inline-flex max-w-full min-w-0 flex-col gap-2">
    <div
      class="group/cmd flex h-10 items-center rounded-md border border-line-strong bg-sunken/80 pl-3.5 text-[0.8125rem] backdrop-blur-sm transition-colors duration-300 hover:border-line-bright"
    >
      <span
        aria-hidden="true"
        class="mr-2.5 font-mono text-brand select-none"
        >$</span
      >
      <code
        class="scroll-cue min-w-0 [scrollbar-width:none] overflow-x-auto font-mono whitespace-nowrap text-ink"
        tabindex="0"
        >{{ command }}</code
      >
      <button
        type="button"
        class="ml-2 grid size-10 shrink-0 cursor-pointer place-items-center text-ink-mute transition-colors duration-200 hover:text-ink"
        :aria-label="
          copied ? t('actions.copied', 'Copied') : t('actions.copy_command', 'Copy command')
        "
        @click="copy"
      >
        <span class="relative size-4">
          <Icon
            name="lucide:copy"
            :class="[
              'absolute inset-0 size-4 transition-all duration-300 ease-spring',
              copied ? 'scale-50 opacity-0' : 'scale-100 opacity-100',
            ]"
          />
          <Icon
            name="lucide:check"
            :class="[
              'absolute inset-0 size-4 text-hue-green transition-all duration-300 ease-spring',
              copied ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
            ]"
          />
        </span>
      </button>
      <span
        class="sr-only"
        aria-live="polite"
        >{{ copied ? t('actions.copied', 'Copied') : '' }}</span
      >
    </div>
    <span
      v-if="caption"
      class="text-sm text-ink-mute"
      >{{ caption }}</span
    >
  </div>
</template>
