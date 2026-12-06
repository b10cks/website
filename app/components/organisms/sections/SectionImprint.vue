<script setup lang="ts">
import type { B10cksCredits } from '~/b10cks/types'

/** Imprint: the logo beside a definition list of legal facts. */
defineProps<{ block: B10cksCredits }>()

const content = inject<Ref<{ name?: string } | null>>('content', ref(null))
</script>

<template>
  <PageSection
    v-editable="block"
    :seam="false"
  >
    <div class="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div
        class="flex flex-col items-start gap-8 lg:sticky lg:top-[calc(var(--header-height)+48px)] lg:self-start"
      >
        <img
          v-if="block.logo?.url"
          v-editable-field="{ id: block.id, field: 'logo' }"
          :src="block.logo.url"
          alt=""
          class="size-12"
        />
        <h1
          v-if="content?.name"
          class="text-title font-[540] text-ink"
        >
          {{ content.name }}
        </h1>
      </div>
      <div class="border-t border-line">
        <B10cksComponent
          v-for="item in block.content"
          :key="item.id"
          :block="item"
        />
      </div>
    </div>
  </PageSection>
</template>
