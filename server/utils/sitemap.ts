import type { IBSitemapEntry } from '@b10cks/client'
import { ApiClient } from '@b10cks/client'

const SITEMAP_RV = '1775732669'
const SITEMAP_PER_PAGE = 100

export type SitemapRuntimeConfig = {
  b10cks?: {
    accessToken?: string
    apiUrl?: string
  }
  public?: {
    appUrl?: string
    siteUrl?: string
  }
}

export function normalizePathSegment(value: string | null | undefined): string {
  return (value || '').trim().replace(/^\/+|\/+$/g, '')
}

export function buildLocalizedPath(
  fullSlug: string | null | undefined,
  languageIso: string | null | undefined
): string {
  const normalizedSlug = normalizePathSegment(fullSlug)
  const normalizedLocale = normalizePathSegment(languageIso)

  if (!normalizedLocale) {
    return normalizedSlug && normalizedSlug !== 'home' ? '/' + normalizedSlug : '/'
  }

  if (!normalizedSlug || normalizedSlug === 'home') {
    return '/' + normalizedLocale
  }

  const localePrefix = normalizedLocale + '/'
  if (normalizedSlug === normalizedLocale || normalizedSlug.indexOf(localePrefix) === 0) {
    return '/' + normalizedSlug
  }

  return '/' + normalizedLocale + '/' + normalizedSlug
}

export function toAbsoluteUrl(path: string, siteUrl?: string): string | null {
  if (!siteUrl) {
    return null
  }

  try {
    return new URL(path, siteUrl).toString()
  } catch {
    return null
  }
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function resolveSiteUrl(runtimeConfig: SitemapRuntimeConfig): string | undefined {
  return [runtimeConfig.public?.appUrl, runtimeConfig.public?.siteUrl]
    .find((value): value is string => typeof value === 'string' && Boolean(value.trim()))
    ?.trim()
}

export function createSitemapClient(runtimeConfig: SitemapRuntimeConfig) {
  const accessToken = runtimeConfig.b10cks?.accessToken || ''
  const apiUrl = runtimeConfig.b10cks?.apiUrl || 'https://api.b10cks.com/api'

  return new ApiClient({
    token: accessToken,
    baseUrl: apiUrl,
    rv: SITEMAP_RV,
  })
}

export async function fetchSitemapEntries(
  language: string,
  runtimeConfig: SitemapRuntimeConfig
): Promise<IBSitemapEntry[]> {
  const client = createSitemapClient(runtimeConfig)
  const response = await client.get('sitemap', {
    language: language,
    per_page: SITEMAP_PER_PAGE,
  })

  if (Array.isArray(response)) {
    return response as IBSitemapEntry[]
  }

  if (response && typeof response === 'object' && 'data' in response) {
    const data = (response as { data?: unknown }).data

    if (Array.isArray(data)) {
      return data as IBSitemapEntry[]
    }

    if (data && typeof data === 'object' && 'data' in data) {
      const nestedData = (data as { data?: unknown }).data

      if (Array.isArray(nestedData)) {
        return nestedData as IBSitemapEntry[]
      }
    }
  }

  return []
}

export function filterSitemapEntries(
  entries: IBSitemapEntry[],
  siteUrl?: string,
  locale?: string
): IBSitemapEntry[] {
  const seen = new Set<string>()

  return entries.filter((entry) => {
    if (locale && entry.language_iso !== locale) {
      return false
    }

    if (entry.meta?.robots?.toLowerCase().includes('noindex')) {
      return false
    }

    const url = toAbsoluteUrl(buildLocalizedPath(entry.full_slug, entry.language_iso), siteUrl)
    if (!url || seen.has(url)) {
      return false
    }

    seen.add(url)
    return true
  })
}

export function renderUrlSet(entries: IBSitemapEntry[], siteUrl?: string): string {
  const urls = entries
    .map((entry) => {
      const loc = toAbsoluteUrl(buildLocalizedPath(entry.full_slug, entry.language_iso), siteUrl)
      if (!loc) {
        return ''
      }

      const lastmod = entry.published_at || undefined

      return [
        '  <url>',
        '    <loc>' + escapeXml(loc) + '</loc>',
        lastmod ? '    <lastmod>' + escapeXml(lastmod) + '</lastmod>' : '',
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n')
    })
    .filter(Boolean)
    .join('\n')

  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls +
    '\n</urlset>'
  )
}

export function renderSitemapIndex(paths: string[], siteUrl?: string): string {
  const sitemaps = paths
    .map((path) => {
      const loc = toAbsoluteUrl(path, siteUrl)
      if (!loc) {
        return ''
      }

      return ['  <sitemap>', '    <loc>' + escapeXml(loc) + '</loc>', '  </sitemap>'].join('\n')
    })
    .filter(Boolean)
    .join('\n')

  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    sitemaps +
    '\n</sitemapindex>'
  )
}
