import type { Category } from './useCategories'

export interface CategoryOption extends Category {
  count: number
}

/**
 * Filters entries by the category in `?category` (a CloudFront cache key param). Only
 * categories that have entries are offered.
 */
export function useCategoryFilter<T extends { content: { categories?: string[] } }>(
  entries: MaybeRefOrGetter<T[]>,
  categories: MaybeRefOrGetter<Category[]>
) {
  const route = useRoute()
  const router = useRouter()

  const active = computed(() => {
    const value = route.query.category
    return typeof value === 'string' && toValue(categories).some((c) => c.key === value)
      ? value
      : null
  })

  const options = computed<CategoryOption[]>(() =>
    toValue(categories)
      .map((category) => ({
        ...category,
        count: toValue(entries).filter((entry) => entry.content.categories?.includes(category.key))
          .length,
      }))
      .filter((option) => option.count > 0)
  )

  const filtered = computed(() => {
    const category = active.value
    const list = toValue(entries)
    return category ? list.filter((entry) => entry.content.categories?.includes(category)) : list
  })

  function select(key: string | null) {
    router.replace({ query: { ...route.query, category: key ?? undefined } })
  }

  return { active, options, filtered, select }
}
