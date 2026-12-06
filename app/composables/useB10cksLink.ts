import type { B10cksLink } from '~/b10cks/types'

export interface ResolvedLink {
  to: string
  target: string
}

/** Resolves a CMS link to a locale-prefixed `to` (keeping a draft preview) and its target. */
export default function useB10cksLink() {
  const { locale } = useI18n()
  const { withVersion } = useContentVersion()

  return (link: B10cksLink | undefined, language?: string): ResolvedLink | undefined => {
    if (!link) {
      return
    }

    if (link.type === 'email') {
      return link.email ? { to: `mailto:${link.email}`, target: '_self' } : undefined
    }

    // Unresolved internal links (unpublished/missing target) and assets have no url
    if (link.type === 'asset' || !link.url) {
      return
    }

    const { url, target } = link
    // Older entries may still carry an anchor the current link type no longer declares
    const anchor = 'anchor' in link && typeof link.anchor === 'string' ? link.anchor : undefined
    const to = anchor ? `${url.trim()}#${anchor}` : url
    const internal = !to.includes('//') && !/^(mailto|tel|sms|javascript):/.test(to)

    return {
      to: internal ? withVersion(`/${language ?? locale.value}${to}`) : to,
      target: target ?? '_self',
    }
  }
}
