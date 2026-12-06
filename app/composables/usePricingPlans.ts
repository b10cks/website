export interface Plan {
  id: string
  name: string
  description: string
  price: number | string
  period: string
  is_free: boolean
  contact_url?: string
  features: string[]
}

/** Plans come live from the b10cks plans API, so prices never drift from the product. */
export async function usePricingPlans() {
  const { data: plans } = await useAsyncData(
    'pricing-plans',
    () => $fetch<{ data: Plan[] }>('https://api.b10cks.com/mgmt/v1/plans'),
    { default: () => [], transform: (response) => response.data }
  )

  return { plans }
}
