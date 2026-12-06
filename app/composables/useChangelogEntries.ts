import type { IBContent } from '@b10cks/client'

import type { B10cksChangelogEntry } from '~/b10cks/types'

/**
 * Changelog entries in the current locale, newest first. Entries without a translation in the
 * locale are served in the default language, so every locale lists the full changelog.
 */
export async function useChangelogEntries() {
  const { locale } = useI18n()
  const { version } = useContentVersion()
  const { dataApi } = useB10cksApi()

  const vid = version.value
  const language = locale.value

  const { data: entries } = await useAsyncData(`changelog-entries-${language}-${vid}`, async () => {
    const items: IBContent<B10cksChangelogEntry>[] = await dataApi.getContents(
      {
        vid,
        filter: { content_type: 'changelogEntry' },
        language_iso: language,
        include_fallback: true,
        sort: ['-content.date'],
        per_page: 100,
      },
      { allPages: true }
    )
    // The delivery API left-joins the published version, so unpublished
    // drafts still appear as rows, drop them unless previewing.
    const visible = vid === 'published' ? items.filter((item) => Boolean(item.published_at)) : items
    // The API sorts overlay translations by their own stored fields, which lack the
    // non-translatable date, so mixed fallback lists come back out of order.
    visible.sort((a, b) => b.content.date.localeCompare(a.content.date))
    // Lists only need the teaser fields, so bodies and SEO meta stay out of the payload.
    return visible.map((item) => ({
      ...item,
      content: { ...item.content, body: undefined, meta: undefined },
    }))
  })

  return { entries }
}
