<script setup lang="ts">
import { marked } from 'marked'

import type { B10cksFaqSection } from '~/b10cks/types'

/** Questions in native disclosure elements, with FAQPage structured data for search. */
const props = defineProps<{ block: B10cksFaqSection }>()

useSchemaOrg(
  computed(() =>
    (props.block.items ?? []).map((item) =>
      defineQuestion({
        name: item.question,
        acceptedAnswer: marked.parse(item.answer ?? '', { async: false }),
      })
    )
  )
)
</script>

<template>
  <PageSection v-editable="block">
    <div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div class="lg:sticky lg:top-[calc(var(--header-height)+48px)] lg:self-start">
        <SectionIntro
          :block-id="block.id"
          :eyebrow="block.eyebrow"
          :title="block.title"
          :lead="block.lead"
        />
      </div>
      <div
        v-reveal
        class="border-t border-line"
      >
        <details
          v-for="(item, i) in block.items"
          :key="item.id"
          v-editable="item"
          class="faq reveal-item group/faq border-b border-line"
          :style="{ '--i': i }"
          :name="`faq-${block.id}`"
        >
          <summary
            class="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[1.125rem] font-[520] tracking-[-0.01em] text-ink transition-colors hover:text-brand-bright [&::-webkit-details-marker]:hidden"
          >
            {{ item.question }}
            <span
              class="relative mt-1.5 size-3 shrink-0"
              aria-hidden="true"
            >
              <span class="absolute top-1/2 left-0 h-px w-3 bg-current" />
              <span
                class="absolute top-0 left-1/2 h-3 w-px bg-current transition-transform duration-300 ease-out group-open/faq:scale-y-0"
              />
            </span>
          </summary>
          <div class="faq-body">
            <Markdown
              :content="item.answer"
              class="max-w-[62ch] pb-7 text-ink-mute"
            />
          </div>
        </details>
      </div>
    </div>
  </PageSection>
</template>

<style scoped>
.faq::details-content {
  block-size: 0;
  overflow-y: clip;
  transition:
    block-size 0.45s var(--ease-out),
    content-visibility 0.45s allow-discrete;
}

.faq[open]::details-content {
  block-size: auto;
}
</style>
