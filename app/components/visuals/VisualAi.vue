<script setup lang="ts">
/** AI in the editor: a request on a field and a streamed suggestion to accept or discard. */
const { t } = await useB10cksTranslations()
const suggestion = t(
  'visual.ai.suggestion',
  'Plan, write and publish in one workspace. Every block stays true to your design system.'
)
const words = computed(() => suggestion.split(' '))
</script>

<template>
  <div class="flex h-full flex-col gap-3 p-4 text-[11px]">
    <div class="panel !rounded-md p-3">
      <span class="mb-1.5 block text-ink-mute">{{ t('visual.editor.field_lead', 'Lead') }}</span>
      <p class="text-ink-faint line-through decoration-line-bright">
        {{ t('visual.ai.before', 'Our CMS is a platform for content which helps teams to manage content.') }}
      </p>
    </div>
    <div class="flex items-center gap-2 rounded-md border border-line-strong bg-sunken/60 px-3 py-2">
      <Icon
        name="lucide:sparkles"
        class="size-3.5 text-hue-violet"
      />
      <span class="text-ink-soft">{{ t('visual.ai.prompt', 'Make it clearer and shorter') }}</span>
      <span class="ml-auto rounded-[3px] border border-line-strong px-1 text-[9px] text-ink-faint">↵</span>
    </div>
    <div class="ai-card panel flex-1 !rounded-md p-3">
      <span class="mb-1.5 flex items-center gap-1.5 text-hue-violet">
        <Icon
          name="lucide:sparkles"
          class="size-3"
        />{{ t('visual.ai.suggested', 'Suggestion') }}
      </span>
      <p class="text-ink">
        <span
          v-for="(word, i) in words"
          :key="i"
          class="word"
          :style="{ '--w': i }"
          >{{ word }}
        </span>
      </p>
      <span class="mt-3 flex gap-1.5">
        <span class="flex h-6 items-center rounded-xs bg-ink px-2.5 font-[560] text-canvas">{{
          t('visual.ai.accept', 'Accept')
        }}</span>
        <span class="flex h-6 items-center rounded-xs border border-line-strong px-2.5 text-ink-soft">{{
          t('visual.ai.discard', 'Discard')
        }}</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.ai-card {
  box-shadow:
    0 0 0 1px oklch(0.7 0.18 298 / 35%),
    0 20px 40px -24px oklch(0.7 0.18 298 / 50%);
}

.word {
  animation: stream 7s steps(1) infinite;
  animation-delay: calc(var(--w) * 90ms);
}

@keyframes stream {
  0% {
    opacity: 0.12;
  }
  12%,
  100% {
    opacity: 1;
  }
}
</style>
