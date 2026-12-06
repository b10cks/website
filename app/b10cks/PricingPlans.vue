<script setup lang="ts">
import type { B10cksPricingPlans } from '~/b10cks/types'

/** Plans come live from the b10cks plans API, so prices never drift from the product. */
interface Plan {
  id: string
  name: string
  description: string
  price: number | string
  period: string
  is_free: boolean
  contact_url?: string
  features: string[]
}

const props = defineProps<{ block: B10cksPricingPlans }>()

const { t } = await useB10cksTranslations()
const { locale } = useI18n()
const appUrl = 'https://app.b10cks.com'

const { data } = await useAsyncData<{ data: Plan[] }>(
  'pricing-plans',
  () => $fetch('https://api.b10cks.com/mgmt/v1/plans'),
  { default: () => ({ data: [] }) }
)

const plans = computed(() => data.value?.data ?? [])
const highlighted = computed(
  () => plans.value.find((plan) => !plan.is_free && !plan.contact_url)?.id
)
const included = computed(() => props.block.included?.split('\n').filter(Boolean) ?? [])

function price(plan: Plan) {
  if (plan.contact_url) return t('labels.plans.on_request', 'On request')
  const amount = Number(plan.price)
  return new Intl.NumberFormat(locale.value, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount)
}

function cta(plan: Plan) {
  if (plan.contact_url)
    return { label: t('actions.plans.contact', 'Talk to us'), to: plan.contact_url }
  return {
    label: plan.is_free
      ? t('actions.plans.start_free', 'Start free')
      : t('actions.plans.start', 'Start building'),
    to: appUrl,
  }
}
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
        v-spotlight
        :class="[
          'spotlight panel reveal-item flex flex-col gap-6 p-6',
          plan.id === highlighted &&
            'shadow-[0_0_0_1px_oklch(0.7_0.155_247/50%),0_30px_60px_-30px_oklch(0.7_0.155_247/40%)]',
        ]"
        :style="{ '--i': i }"
      >
        <div class="flex flex-col gap-2">
          <span class="flex items-center justify-between">
            <span class="text-[1.0625rem] font-[540] text-ink">{{ plan.name }}</span>
            <UiBadge
              v-if="plan.id === highlighted"
              tone="brand"
              >{{ t('labels.plans.popular', 'Popular') }}</UiBadge
            >
          </span>
          <p class="min-h-[3em] text-sm leading-relaxed text-ink-mute">{{ plan.description }}</p>
        </div>
        <p class="flex items-baseline gap-1.5">
          <span class="text-[2.5rem] leading-none font-[520] tracking-[-0.04em] text-ink">{{
            price(plan)
          }}</span>
          <span
            v-if="!plan.contact_url"
            class="text-sm text-ink-mute"
            >/ {{ t('labels.plans.month', 'month') }}</span
          >
        </p>
        <UiButton
          :to="cta(plan).to"
          target="_blank"
          :variant="plan.id === highlighted ? 'primary' : 'secondary'"
          arrow="right"
          class="w-full"
        >
          {{ cta(plan).label }}
        </UiButton>
        <ul class="flex flex-col gap-2.5 border-t border-line pt-6">
          <li
            v-for="feature in plan.features"
            :key="feature"
            class="flex gap-2.5 text-sm text-ink-soft"
          >
            <Icon
              name="lucide:check"
              class="mt-0.5 size-3.5 shrink-0 text-brand-bright"
            />{{ feature }}
          </li>
        </ul>
      </li>
    </ul>

    <div
      v-if="included.length || block.note"
      v-reveal
      class="reveal-item mt-6 grid gap-8 rounded-lg border border-line p-6 md:grid-cols-[1fr_2fr] md:p-8"
    >
      <p class="text-[1.0625rem] font-[540] text-ink">
        {{ t('labels.plans.every_plan', 'Included in every plan') }}
      </p>
      <div class="flex flex-col gap-6">
        <ul
          v-if="included.length"
          class="grid gap-x-6 gap-y-2.5 sm:grid-cols-2"
        >
          <li
            v-for="item in included"
            :key="item"
            class="flex gap-2.5 text-[0.9375rem] text-ink-soft"
          >
            <Icon
              name="lucide:check"
              class="mt-1 size-3.5 shrink-0 text-hue-green"
            />{{ item }}
          </li>
        </ul>
        <Markdown
          v-if="block.note"
          :content="block.note"
          class="text-[0.9375rem]! text-ink-mute"
        />
      </div>
    </div>
  </PageSection>
</template>
