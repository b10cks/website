/**
 * Site path for a CMS `full_slug` (which may carry a leading slash) in the current or a given
 * locale. The `home` entry maps to the locale root; draft previews keep their version param.
 */
export function useContentPath() {
  const { locale } = useI18n()
  const { withVersion } = useContentVersion()

  return (fullSlug: string | null | undefined, language: string = locale.value) => {
    const slug = fullSlug?.replace(/^\/+|\/+$/g, '') ?? ''
    return withVersion(slug && slug !== 'home' ? `/${language}/${slug}` : `/${language}`)
  }
}
