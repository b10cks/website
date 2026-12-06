<script setup lang="ts">
/** A content model: a page whose body slot accepts typed blocks, drawn as connected schemas. */
const { t } = await useB10cksTranslations()

const fields = computed(() => [
  { name: 'title', type: t('visual.model.type_text', 'Text') },
  { name: 'lead', type: t('visual.model.type_textarea', 'Textarea') },
  { name: 'actions', type: t('visual.model.type_blocks', 'Blocks') },
  { name: 'visual', type: t('visual.model.type_option', 'Option') },
])
</script>

<template>
  <div class="relative h-full p-5 text-[11px]">
    <svg
      class="absolute inset-0 size-full"
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        class="wire"
        d="M118 96 C 160 96, 160 70, 214 70"
      />
      <path
        class="wire"
        d="M118 96 C 160 96, 160 196, 214 196"
        style="animation-delay: -1.2s"
      />
    </svg>
    <div class="relative grid h-full grid-cols-[34%_1fr] items-center gap-[12%]">
      <div class="panel !rounded-md p-3">
        <div class="mb-2 flex items-center gap-1.5 text-ink">
          <Icon
            name="lucide:file"
            class="size-3 text-ink-mute"
          />
          <span class="font-[540]">{{ t('visual.model.page', 'Page') }}</span>
          <span class="ml-auto rounded-[3px] border border-line-strong px-1 text-[9px] text-ink-mute">root</span>
        </div>
        <div class="flex flex-col gap-1 text-ink-mute">
          <span class="flex justify-between rounded-xs bg-raised-2 px-1.5 py-1 text-ink"
            >body <span class="text-brand-bright">{{ t('visual.model.type_blocks', 'Blocks') }}</span></span
          >
          <span class="flex justify-between px-1.5 py-1">meta <span>SEO</span></span>
        </div>
      </div>
      <div class="flex flex-col gap-4">
        <div class="panel !rounded-md p-3 shadow-[0_0_0_1px_oklch(0.7_0.155_247/35%)]">
          <div class="mb-2 flex items-center gap-1.5 text-ink">
            <span class="size-2 rounded-[2px] bg-brand" />
            <span class="font-[540]">{{ t('visual.editor.block_hero', 'Hero') }}</span>
            <span class="ml-auto text-[9px] text-ink-faint">{{ t('visual.model.section', 'Section') }}</span>
          </div>
          <div class="grid grid-cols-2 gap-1">
            <span
              v-for="field in fields"
              :key="field.name"
              class="flex justify-between gap-2 rounded-xs bg-raised-2 px-1.5 py-1 text-ink-soft"
            >
              {{ field.name }}<span class="text-ink-faint">{{ field.type }}</span>
            </span>
          </div>
        </div>
        <div class="panel !rounded-md p-3 opacity-90">
          <div class="mb-2 flex items-center gap-1.5 text-ink">
            <span class="size-2 rounded-[2px] bg-hue-green" />
            <span class="font-[540]">{{ t('visual.model.block_features', 'Feature grid') }}</span>
            <span class="ml-auto text-[9px] text-ink-faint">{{ t('visual.model.section', 'Section') }}</span>
          </div>
          <div class="flex gap-1">
            <span
              v-for="n in 3"
              :key="n"
              class="h-5 flex-1 rounded-xs border border-dashed border-line-strong"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wire {
  fill: none;
  stroke: var(--color-brand);
  stroke-width: 1;
  stroke-dasharray: 4 5;
  vector-effect: non-scaling-stroke;
  opacity: 0.7;
  animation: flow 2.4s linear infinite;
}

@keyframes flow {
  to {
    stroke-dashoffset: -36;
  }
}
</style>
