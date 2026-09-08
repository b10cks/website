export async function useB10cksTranslations() {
  const { locale } = useI18n()
  const { useDataEntries } = useB10cksApi()

  // `dimension` selects the locale-specific value; unknown dimensions fall back
  // to the base (en) value on the API side.
  const params = { per_page: 500, dimension: locale.value }
  const { data } = await useDataEntries('translations', params, {
    key: `translations-${locale.value}`,
  })

  const messages = computed(
    () => new Map((data.value ?? []).map((entry) => [entry.key, entry.value]))
  )

  const t = (key: string, fallback = key, replacements?: Record<string, string | number>) => {
    let message = messages.value.get(key) ?? fallback
    for (const [name, value] of Object.entries(replacements ?? {})) {
      message = message.replaceAll(`{${name}}`, String(value))
    }
    return message
  }

  return { t }
}
