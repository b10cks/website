import type { RouteLocationRaw } from '#vue-router'
import type { B10cksLink } from '~/b10cks/types'

export default function useB10cksLink() {
  return (
    link: B10cksLink | undefined,
    language?: string
  ):
    | {
        to: string | RouteLocationRaw
        target?: string
      }
    | undefined => {
    if (!link) {
      return
    }

    const { locale, strategy } = useI18n()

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
    let to = anchor ? `${url.trim()}#${anchor}` : url

    if (
      (['prefix', 'prefix_and_default'] as (typeof strategy)[]).includes(strategy) &&
      !to.includes('//') &&
      !/^(mailto|tel|sms|javascript)/.test(to)
    ) {
      to = `/${language ?? locale.value}${to}`
    }

    return {
      to,
      target: target ?? '_self',
    }
  }
}
