/** Site path for a CMS `full_slug` (which may carry a leading slash); the `home` entry maps to the locale root. */
export function contentPath(locale: string, fullSlug: string | null | undefined): string {
  const slug = fullSlug?.replace(/^\/+|\/+$/g, '') ?? ''
  return slug && slug !== 'home' ? `/${locale}/${slug}` : `/${locale}`
}
