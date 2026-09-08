export interface ChangelogCategory {
  key: string
  label: string
  accent: string
}

const ACCENT_COUNT = 5

export async function useChangelogCategories() {
  const { locale } = useI18n()
  const { useDataEntries } = useB10cksApi()

  const params = { per_page: 100, dimension: locale.value }
  const { data } = await useDataEntries('changelog-categories', params, {
    key: `changelog-categories-${locale.value}`,
  })

  const categories = computed<ChangelogCategory[]>(() =>
    (data.value ?? []).map((entry, index) => ({
      key: entry.key,
      label: entry.value,
      accent: `var(--accent-${(index % ACCENT_COUNT) + 1})`,
    }))
  )

  const categoryLabel = (key: string) =>
    categories.value.find((category) => category.key === key)?.label ?? key

  const categoryAccent = (key: string) =>
    categories.value.find((category) => category.key === key)?.accent ?? 'var(--muted)'

  return { categories, categoryLabel, categoryAccent }
}
