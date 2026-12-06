<script setup lang="ts">
import type { B10cksStatsBand } from '~/b10cks/types'

defineProps<{ block: B10cksStatsBand }>()
</script>

<template>
  <PageSection
    v-editable="block"
    pad="none"
    :inset="false"
  >
    <div
      v-reveal
      class="grid md:grid-cols-[1fr_2fr]"
    >
      <h2
        v-if="block.title"
        v-editable-field="{ id: block.id, field: 'title' }"
        class="reveal-item flex items-end border-line px-[clamp(20px,4vw,56px)] py-10 text-headline font-[540] whitespace-pre-line text-ink max-md:border-b md:border-r md:py-14"
      >
        {{ block.title }}
      </h2>
      <dl class="grid grid-cols-2 overflow-hidden lg:auto-cols-fr lg:grid-flow-col">
        <div
          v-for="(item, i) in block.items"
          :key="item.id"
          v-editable="item"
          class="reveal-item flex flex-col-reverse justify-end gap-2 px-[clamp(20px,3vw,40px)] py-10 shadow-[1px_1px_0_0_var(--color-line)] md:py-14"
          :style="{ '--i': i + 1 }"
        >
          <dt class="text-[0.9375rem] text-ink-mute">{{ item.label }}</dt>
          <dd
            class="text-[clamp(2.5rem,1.8rem+2.4vw,3.75rem)] leading-none font-[520] tracking-[-0.045em] text-ink"
          >
            <CountUp :value="item.value" />
          </dd>
        </div>
      </dl>
    </div>
  </PageSection>
</template>
