const PARAM = 'b10cks_vid'
const PUBLISHED = 'published'

/**
 * The content version every CMS fetch uses. It is seeded once from `?b10cks_vid` on the first
 * request and kept in state, so a draft preview survives client-side navigation. `withVersion`
 * adds the param to internal paths, so reloads and new tabs stay in the preview as well.
 */
export function useContentVersion() {
  const version = useState(
    'content-version',
    () => useRequestURL().searchParams.get(PARAM) || PUBLISHED
  )
  const isPreview = computed(() => version.value !== PUBLISHED)

  function withVersion(path: string) {
    if (!isPreview.value || !path.startsWith('/') || path.startsWith('//')) return path
    const url = new URL(path, 'http://site')
    url.searchParams.set(PARAM, version.value)
    return `${url.pathname}${url.search}${url.hash}`
  }

  return { version: readonly(version), isPreview, withVersion, param: PARAM }
}
