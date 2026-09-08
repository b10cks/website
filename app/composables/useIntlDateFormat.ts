export function useIntlDateFormat(options: Intl.DateTimeFormatOptions = { dateStyle: 'long' }) {
  const { localeProperties } = useI18n()
  const formatter = computed(
    () => new Intl.DateTimeFormat(localeProperties.value.language || 'en-US', options)
  )

  return (value: string | Date | null | undefined): string =>
    value ? formatter.value.format(new Date(value)) : ''
}
