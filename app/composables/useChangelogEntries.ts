import type { IBContent } from '@b10cks/client'

import type { B10cksChangelogEntry } from '~/b10cks/types'

/**
 * Changelog entries in the current locale, newest first. A locale without entries of its own
 * gets the default locale's entries, the same way a single changelog page falls back to it.
 */
export async function useChangelogEntries() {
  const { locale, defaultLocale } = useI18n()
  const { version } = useContentVersion()
  const { dataApi } = useB10cksApi()

  const vid = version.value
  const language = locale.value

  const fetchEntries = async (language_iso: string) => {
    const items: IBContent<B10cksChangelogEntry>[] = await dataApi.getContents(
      {
        vid,
        filter: { content_type: 'changelogEntry' },
        language_iso,
        sort: ['-content.date'],
        per_page: 100,
      },
      { allPages: true }
    )
    // The delivery API left-joins the published version, so unpublished
    // drafts still appear as rows — drop them unless previewing.
    return vid === 'published' ? items.filter((item) => Boolean(item.published_at)) : items
  }

  const { data: entries } = await useAsyncData(`changelog-entries-${language}-${vid}`, async () => {
    const own = await fetchEntries(language)
    const items = own.length || language === defaultLocale ? own : await fetchEntries(defaultLocale)
    // Lists only need the teaser fields, so bodies and SEO meta stay out of the payload.
    return items.map((item) => ({
      ...item,
      content: { ...item.content, body: undefined, meta: undefined },
    }))
  })

  return { entries }
}
