export interface Category {
  key: string
  label: string
  accent: string
}

/** Blog or changelog categories from their data source, each with a stable accent colour. */
export async function useCategories(source: 'blog-categories' | 'changelog-categories') {
  const { locale } = useI18n()
  const { useDataEntries } = useB10cksApi()

  const params = { per_page: 100, dimension: locale.value }
  const { data } = await useDataEntries(source, params, {
    key: `${source}-${locale.value}`,
  })

  const categories = computed<Category[]>(() =>
    (data.value ?? []).map((entry, index) => ({
      key: entry.key,
      label: entry.value,
      accent: categoryAccentAt(index),
    }))
  )

  /** The categories behind a list of keys, in the given order; unknown keys show as they are. */
  const resolve = (keys: string[] | undefined): Category[] =>
    (keys ?? []).map(
      (key) =>
        categories.value.find((category) => category.key === key) ?? {
          key,
          label: key,
          accent: 'var(--color-ink-faint)',
        }
    )

  return { categories, resolve }
}
