<script setup lang="ts">
import type { B10cksPricingPlans } from '~/b10cks/types'
import type { Plan } from '~/composables/usePricingPlans'

/** Plan cards, the first paid self-service plan highlighted, then what every plan includes. */
const props = defineProps<{ block: B10cksPricingPlans; plans: Plan[] }>()

const { t } = await useB10cksTranslations()

const highlighted = computed(
  () => props.plans.find((plan) => !plan.is_free && !plan.contact_url)?.id
)
const included = computed(() => props.block.included?.split('\n').filter(Boolean) ?? [])
</script>

<template>
  <PageSection v-editable="block">
    <SectionIntro
      :block-id="block.id"
      :eyebrow="block.eyebrow"
      :title="block.title"
      :lead="block.lead"
      class="mb-14 md:mb-20"
    />

    <ul
      v-reveal
      class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      <li
        v-for="(plan, i) in plans"
        :key="plan.id"
        class="reveal-item"
        :style="{ '--i': i }"
      >
        <PlanCard
          :plan="plan"
          :highlighted="plan.id === highlighted"
        />
      </li>
    </ul>

    <div
      v-if="included.length || block.note"
      v-reveal
      class="reveal-item mt-6 grid gap-8 rounded-lg border border-line p-6 md:grid-cols-[1fr_2fr] md:p-8"
    >
      <h3 class="text-[1.0625rem] font-[540] text-ink">
        {{ t('labels.plans.every_plan', 'Included in every plan') }}
      </h3>
      <div class="flex flex-col gap-6">
        <CheckList
          v-if="included.length"
          :items="included"
          tone="green"
          class="gap-x-6 text-[0.9375rem] text-ink-soft sm:grid-cols-2"
        />
        <Markdown
          v-if="block.note"
          :content="block.note"
          class="text-[0.9375rem]! text-ink-mute"
        />
      </div>
    </div>
  </PageSection>
</template>
