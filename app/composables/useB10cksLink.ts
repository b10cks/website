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
    const { type, url, email, anchor, target = '_self' } = link

    let to = url
    if (type === 'email') {
      return {
        to: `mailto:${email}`,
        target,
      }
    }

    if (anchor) {
      to = `${to.trim()}#${anchor}`
    }

    if (
      (['prefix', 'prefix_and_default'] as (typeof strategy)[]).includes(strategy) &&
      !to.includes('//') &&
      !/^(mailto|tel|sms|javascript)/.test(to)
    ) {
      to = `/${language ?? locale.value}${to}`
    }

    return {
      to,
      target,
    }
  }
}
