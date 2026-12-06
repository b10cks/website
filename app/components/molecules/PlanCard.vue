<script setup lang="ts">
import type { Plan } from '~/composables/usePricingPlans'

/** One plan: name, price, call to action and its features. `highlighted` marks the pick. */
const props = defineProps<{ plan: Plan; highlighted?: boolean }>()

const { t } = await useB10cksTranslations()
const { locale } = useI18n()
const appUrl = 'https://app.b10cks.com'

const price = computed(() => {
  if (props.plan.contact_url) return t('labels.plans.on_request', 'On request')
  const amount = Number(props.plan.price)
  return new Intl.NumberFormat(locale.value, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount)
})

const cta = computed(() => {
  if (props.plan.contact_url)
    return { label: t('actions.plans.contact', 'Talk to us'), to: props.plan.contact_url }
  return {
    label: props.plan.is_free
      ? t('actions.plans.start_free', 'Start free')
      : t('actions.plans.start', 'Start building'),
    to: appUrl,
  }
})
</script>

<template>
  <article
    :class="[
      'spotlight panel flex h-full flex-col gap-6 p-6',
      highlighted &&
        'shadow-[0_0_0_1px_oklch(0.7_0.155_247/50%),0_30px_60px_-30px_oklch(0.7_0.155_247/40%)]',
    ]"
  >
    <div class="flex flex-col gap-2">
      <span class="flex items-center justify-between">
        <h3 class="text-[1.0625rem] font-[540] text-ink">{{ plan.name }}</h3>
        <UiBadge
          v-if="highlighted"
          tone="brand"
          >{{ t('labels.plans.popular', 'Popular') }}</UiBadge
        >
      </span>
      <p class="min-h-[3em] text-sm leading-relaxed text-ink-mute">{{ plan.description }}</p>
    </div>
    <p class="flex items-baseline gap-1.5">
      <span class="text-[2.5rem] leading-none font-[520] tracking-[-0.04em] text-ink">{{
        price
      }}</span>
      <span
        v-if="!plan.contact_url"
        class="text-sm text-ink-mute"
        >/ {{ t('labels.plans.month', 'month') }}</span
      >
    </p>
    <UiButton
      :to="cta.to"
      target="_blank"
      :variant="highlighted ? 'primary' : 'secondary'"
      arrow="right"
      class="w-full"
    >
      {{ cta.label }}
    </UiButton>
    <CheckList
      :items="plan.features"
      class="border-t border-line pt-6 text-sm text-ink-soft"
    />
  </article>
</template>
