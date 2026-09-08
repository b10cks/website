<script setup lang="ts">
import type { B10cksPricingTable } from '~/b10cks/types'

defineProps<{ block: B10cksPricingTable }>()

interface Plan {
  id: string
  name: string
  description: string
  price: number
  period: string
  is_free: boolean
  contact_url?: string
  features: string[]
}

const { t } = await useB10cksTranslations()
const { elRef, isVisible } = useOnceVisible()

const { data: plans } = await useAsyncData<{ data: Plan[] }>(
  'pricing-plans',
  () => $fetch('https://api.b10cks.com/mgmt/v1/plans'),
  { default: () => ({ data: [] }) }
)

const priceLabel = (plan: Plan) => {
  if (plan.contact_url) return t('labels.plans.onRequest', 'On request')
  if (plan.is_free) return t('labels.plans.free', 'Free')
  return `€${plan.price}`
}

const actionLabel = (plan: Plan) => {
  if (plan.contact_url) return t('actions.plans.contactUs', 'Contact us')
  if (plan.is_free) return t('actions.plans.startFree', 'Start free')
  return t('actions.plans.select', 'Start building')
}
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    class="fx-group grid gap-12 xl:gap-16"
    :data-visible="isVisible"
  >
    <div
      v-if="block.subheader || block.header || block.intro"
      class="rail-pad grid gap-7 xl:grid-cols-[1.2fr_1fr] xl:items-end xl:gap-12"
    >
      <div>
        <p
          v-if="block.subheader"
          v-editable-field="{ id: block.id, field: 'subheader' }"
          class="eyebrow fx-item mb-7"
        >
          {{ block.subheader }}
        </p>
        <h2
          v-if="block.header"
          v-editable-field="{ id: block.id, field: 'header' }"
          class="fx-item text-[clamp(30px,3.8vw,54px)] leading-[1.09] font-medium tracking-[-0.045em] text-balance whitespace-pre-line text-primary"
          style="--fx-i: 1"
        >
          {{ block.header }}
        </h2>
      </div>
      <p
        v-if="block.intro"
        v-editable-field="{ id: block.id, field: 'intro' }"
        class="fx-item max-w-[35rem] text-[17px] leading-[1.8] text-foreground xl:max-w-[360px] xl:justify-self-end"
        style="--fx-i: 2"
      >
        {{ block.intro }}
      </p>
    </div>

    <div class="block-grid sm:grid-cols-2 xl:grid-cols-3">
      <div
        v-for="(plan, index) in plans.data"
        :key="plan.id"
        class="cell cell-wash fx-item fx-fade gap-0"
        :style="{ '--fx-i': index + 3 }"
      >
        <h3 class="text-2xl leading-[1.15] font-medium tracking-[-0.03em] text-primary">
          {{ plan.name }}
        </h3>
        <p class="mt-3 text-[15px] leading-[1.6] text-muted-foreground">{{ plan.description }}</p>

        <p class="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span class="text-5xl leading-[1.05] font-medium tracking-[-0.055em] text-primary">{{
            priceLabel(plan)
          }}</span>
          <span
            v-if="!plan.contact_url && !plan.is_free"
            class="font-mono text-[13px] text-foreground"
            >{{ t('labels.plans.perMonth', 'per month') }}</span
          >
        </p>

        <ul class="mt-8 grid grow content-start">
          <li
            v-for="feature in plan.features"
            :key="feature"
            class="flex gap-3 py-[9px] text-[15px] leading-[1.6] text-foreground"
          >
            <span
              aria-hidden="true"
              class="font-mono text-accent"
              >+</span
            >
            {{ feature }}
          </li>
        </ul>

        <UiButton
          :href="plan.contact_url || 'https://app.b10cks.com/'"
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          class="mt-8 flex w-full"
        >
          {{ actionLabel(plan) }}
        </UiButton>
      </div>
    </div>
  </section>
</template>
