import type { Plan } from '~/composables/usePricingPlans'

type Translate = Awaited<ReturnType<typeof useB10cksTranslations>>['t']

const APP_URL = 'https://app.b10cks.com'

/** Price label and call to action of a plan, shared by everything that sells one. */
export function planOffer(plan: Plan, t: Translate, locale: string) {
  if (plan.contact_url) {
    return {
      price: t('labels.plans.on_request', 'On request'),
      perMonth: false,
      cta: { label: t('actions.plans.contact', 'Talk to us'), to: plan.contact_url },
    }
  }

  const amount = Number(plan.price)
  return {
    price: new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    }).format(amount),
    perMonth: true,
    cta: {
      label: plan.is_free
        ? t('actions.plans.start_free', 'Start free')
        : t('actions.plans.start', 'Start building'),
      to: APP_URL,
    },
  }
}

/** The plan to highlight: the first paid plan people can buy on their own. */
export function highlightedPlan(plans: Plan[]) {
  return plans.find((plan) => !plan.is_free && !plan.contact_url)
}
