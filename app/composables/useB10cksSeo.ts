import type { IBContent } from '@b10cks/client'
import type { MaybeRefOrGetter } from 'vue'
import { computed, toValue } from 'vue'

type MetaImage =
  | {
      full_path?: string | null
    }
  | null
  | undefined

type SeoMetaSource = {
  title?: string
  description?: string
  canonical?: string
  robots?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: MetaImage
}

type MetaPathInput = string | string[] | ((content: IBContent) => SeoMetaSource | null | undefined)

type TwitterCardType = 'summary' | 'summary_large_image' | 'app' | 'player'

export type UseB10cksSeoOptions = {
  block?: MaybeRefOrGetter<object | null | undefined>
  content: MaybeRefOrGetter<IBContent | null | undefined>
  site?: string
  metaPath?: MetaPathInput
  defaultOgImage?: MetaImage
  imageWidth?: number
  imageHeight?: number
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function getNestedValue(source: unknown, path: string | string[]): unknown {
  if (!isRecord(source)) {
    return undefined
  }

  const segments = Array.isArray(path)
    ? path
    : path
        .split('.')
        .map((segment) => segment.trim())
        .filter(Boolean)

  return segments.reduce<unknown>((current, segment) => {
    if (!isRecord(current)) {
      return undefined
    }

    return current[segment]
  }, source)
}

function normalizePathSegment(value: string | null | undefined): string {
  return (value || '').trim().replace(/^\/+|\/+$/g, '')
}

function buildLocalizedPath(
  fullSlug: string | null | undefined,
  locale: string | null | undefined
): string {
  const normalizedSlug = normalizePathSegment(fullSlug)
  const normalizedLocale = normalizePathSegment(locale)

  if (!normalizedLocale) {
    return normalizedSlug ? `/${normalizedSlug}` : '/'
  }

  if (!normalizedSlug || normalizedSlug === 'home') {
    return `/${normalizedLocale}`
  }

  const localePrefix = `${normalizedLocale}/`
  if (normalizedSlug === normalizedLocale || normalizedSlug.startsWith(localePrefix)) {
    return `/${normalizedSlug}`
  }

  return `/${normalizedLocale}/${normalizedSlug}`
}

function toAbsoluteUrl(path: string, siteUrl?: string): string | undefined {
  if (!siteUrl) {
    return undefined
  }

  try {
    return new URL(path, siteUrl).toString()
  } catch {
    return undefined
  }
}

function dedupeAlternates(alternates: Array<{ hreflang: string; href: string }>) {
  const seen = new Set<string>()

  return alternates.filter((alternate) => {
    const key = `${alternate.hreflang}::${alternate.href}`
    if (seen.has(key)) {
      return false
    }

    seen.add(key)
    return true
  })
}

export function useB10cksSeo(options: UseB10cksSeoOptions) {
  const runtimeConfig = useRuntimeConfig()
  const { locale, locales, defaultLocale } = useI18n()
  const siteUrl = computed(() => {
    const candidate = [
      options.site,
      runtimeConfig.public.appUrl,
      runtimeConfig.public.siteUrl,
    ].find((value): value is string => typeof value === 'string' && Boolean(value.trim()))

    return candidate?.trim()
  })
  const siteName = computed(() => {
    const candidate = [runtimeConfig.public.siteName, 'b10cks CMS'].find(
      (value): value is string => typeof value === 'string' && Boolean(value.trim())
    )

    return candidate?.trim()
  })
  const resolvedDefaultLocale = computed(() => {
    const configuredDefaultLocale = String(defaultLocale || '').trim()
    if (configuredDefaultLocale) {
      return configuredDefaultLocale
    }

    const localeEntries = Array.isArray(locales.value) ? locales.value : []
    const fallbackLocale = localeEntries.find((entry) => {
      if (typeof entry === 'string') {
        return false
      }

      return Boolean(entry?.default)
    })

    if (fallbackLocale && typeof fallbackLocale !== 'string' && fallbackLocale.code) {
      return String(fallbackLocale.code).trim()
    }

    return ''
  })
  /** Only locales this site serves; the CMS may still hold versions in other languages. */
  const servedLocales = computed(
    () =>
      new Set<string>(
        locales.value.map((entry) => (typeof entry === 'string' ? entry : entry.code))
      )
  )
  const $img = useImage()

  const content = computed(() => toValue(options.content) || null)
  const block = computed(() => toValue(options.block) || null)

  const resolvedMeta = computed<SeoMetaSource>(() => {
    const currentContent = content.value
    const currentBlock = block.value

    if (!currentContent) {
      return {}
    }

    if (typeof options.metaPath === 'function') {
      return options.metaPath(currentContent) || {}
    }

    const source: unknown = currentBlock || currentContent
    const path = options.metaPath || 'meta'
    const value = getNestedValue(source, path)

    return isRecord(value) ? (value as SeoMetaSource) : {}
  })

  const imageUrl = computed(() => {
    const image = resolvedMeta.value.ogImage ?? options.defaultOgImage
    const fullPath = image?.full_path

    if (!fullPath) {
      return undefined
    }

    return $img(
      fullPath,
      {
        width: options.imageWidth ?? 1200,
        height: options.imageHeight ?? 630,
      },
      {
        provider: 'ilum',
      }
    )
  })

  const pageTitle = computed(() => resolvedMeta.value.title || content.value?.name || undefined)
  const ogTitle = computed(() => resolvedMeta.value.ogTitle || pageTitle.value)
  const ogDescription = computed(
    () => resolvedMeta.value.ogDescription || resolvedMeta.value.description || undefined
  )
  const ogType = computed<'website'>(() => 'website')
  const twitterCard = computed<TwitterCardType>(() =>
    imageUrl.value ? 'summary_large_image' : 'summary'
  )

  const canonicalPath = computed(() => {
    const explicitCanonical = resolvedMeta.value.canonical?.trim()
    if (explicitCanonical) {
      return explicitCanonical
    }

    return buildLocalizedPath(content.value?.full_slug, locale.value)
  })

  const canonicalUrl = computed(() => {
    const value = canonicalPath.value
    if (!value) {
      return undefined
    }

    if (/^https?:\/\//i.test(value)) {
      return value
    }

    return toAbsoluteUrl(value, siteUrl.value)
  })

  const alternateLinks = computed<Array<{ hreflang: string; href: string }>>(() => {
    const currentContent = content.value
    if (!currentContent) {
      return []
    }

    const currentLocale = String(locale.value || '').trim()
    const defaultLocaleCode = resolvedDefaultLocale.value
    const selfHref = toAbsoluteUrl(
      buildLocalizedPath(currentContent.full_slug, currentLocale),
      siteUrl.value
    )

    const selfAlternate =
      currentLocale && selfHref ? [{ hreflang: currentLocale, href: selfHref }] : []

    const translatedAlternates = (currentContent.translations || [])
      .map((translation) => {
        const hreflang = String(translation.language_iso || '').trim()
        const href = toAbsoluteUrl(
          buildLocalizedPath(translation.full_slug, hreflang),
          siteUrl.value
        )

        if (!hreflang || !href || !servedLocales.value.has(hreflang)) {
          return null
        }

        return { hreflang, href }
      })
      .filter((alternate): alternate is { hreflang: string; href: string } => Boolean(alternate))

    const alternates = dedupeAlternates([...selfAlternate, ...translatedAlternates])
    const xDefault = defaultLocaleCode
      ? alternates.find((alternate) => alternate.hreflang === defaultLocaleCode)
      : undefined

    return xDefault
      ? dedupeAlternates([...alternates, { hreflang: 'x-default', href: xDefault.href }])
      : alternates
  })

  useSeoMeta({
    title: () => pageTitle.value,
    description: () => resolvedMeta.value.description,
    robots: () => resolvedMeta.value.robots,
    ogTitle: () => ogTitle.value,
    ogDescription: () => ogDescription.value,
    ogImage: () => imageUrl.value,
    ogUrl: () => canonicalUrl.value,
    ogType: () => ogType.value,
    ogSiteName: () => siteName.value,
    twitterCard: () => twitterCard.value,
    twitterTitle: () => ogTitle.value,
    twitterDescription: () => ogDescription.value,
    twitterImage: () => imageUrl.value,
  })

  useHead({
    link: () => {
      const links: Array<Record<string, string>> = []

      if (canonicalUrl.value) {
        links.push({
          rel: 'canonical',
          href: canonicalUrl.value,
        })
      }

      for (const alternate of alternateLinks.value) {
        links.push({
          rel: 'alternate',
          hreflang: alternate.hreflang,
          href: alternate.href,
        })
      }

      return links
    },
  })

  useSchemaOrg([
    defineWebPage({
      url: canonicalUrl,
      inLanguage: locale.value,
      primaryImageOfPage: imageUrl,
      name: () => pageTitle.value,
      description: () => resolvedMeta.value.description,
    }),
  ])

  return {
    meta: resolvedMeta,
    imageUrl,
    canonicalUrl,
    alternateLinks,
  }
}
