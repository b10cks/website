<script setup lang="ts">
import type { B10cksComplianceBand } from '~/b10cks/types'

/**
 * Enterprise band: intro and actions beside up to four capabilities, then a row of badges. It
 * ships no copy of its own, so every claim on it comes from the CMS.
 */
defineProps<{ block: B10cksComplianceBand }>()

const badgesId = useId()
</script>

<template>
  <PageSection
    :id="block.anchor"
    v-editable="block"
  >
    <div class="spotlight panel overflow-hidden">
      <div
        class="grid grid-cols-1 gap-12 p-6 md:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:p-14"
      >
        <SectionIntro
          :block-id="block.id"
          :eyebrow="block.eyebrow"
          :title="block.title"
          :lead="block.lead"
          size="headline"
        >
          <ActionRow
            v-if="block.actions?.length"
            :actions="block.actions"
          />
        </SectionIntro>
        <ul
          v-if="block.capabilities?.length"
          v-reveal
          class="grid content-start gap-x-10 gap-y-9 sm:grid-cols-2"
        >
          <li
            v-for="(item, i) in block.capabilities"
            :key="item.id"
            class="reveal-item"
            :style="{ '--i': i }"
          >
            <FeatureCell
              :item="item"
              compact
            />
          </li>
        </ul>
      </div>
      <div
        v-if="block.badges?.length"
        class="flex flex-col gap-4 border-t border-line px-6 py-5 md:flex-row md:items-center md:gap-8 md:px-10 lg:px-14"
      >
        <p
          v-if="block.badgesLabel"
          :id="badgesId"
          v-editable-field="{ id: block.id, field: 'badgesLabel' }"
          class="shrink-0 text-sm font-[520] text-ink-mute"
        >
          {{ block.badgesLabel }}
        </p>
        <ul
          :aria-labelledby="block.badgesLabel ? badgesId : undefined"
          class="flex flex-wrap gap-2"
        >
          <li
            v-for="badge in block.badges"
            :key="badge.id"
            v-editable="badge"
            class="inline-flex h-8 items-center gap-2 rounded-sm border border-line-strong bg-raised-2/60 px-3 text-sm text-ink-soft"
          >
            <Icon
              v-if="badge.icon"
              :name="iconName(badge.icon)"
              class="size-4 text-hue-green"
              aria-hidden="true"
            />
            {{ badge.label }}
          </li>
        </ul>
      </div>
    </div>
  </PageSection>
</template>
