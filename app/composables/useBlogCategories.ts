export interface BlogCategory {
  key: string
  label: string
  accent: string
}

export async function useBlogCategories() {
  const { locale } = useI18n()
  const { useDataEntries } = useB10cksApi()

  const params = { per_page: 100, dimension: locale.value }
  const { data } = await useDataEntries('blog-categories', params, {
    key: `blog-categories-${locale.value}`,
  })

  const categories = computed<BlogCategory[]>(() =>
    (data.value ?? []).map((entry, index) => ({
      key: entry.key,
      label: entry.value,
      accent: categoryAccentAt(index),
    }))
  )

  const categoryLabel = (key: string) =>
    categories.value.find((category) => category.key === key)?.label ?? key

  const categoryAccent = (key: string) =>
    categories.value.find((category) => category.key === key)?.accent ?? 'var(--color-ink-faint)'

  return { categories, categoryLabel, categoryAccent }
}
