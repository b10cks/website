import type { B10cksChangelogEntry } from '~/b10cks/types'

export async function useChangelogEntries() {
  const { locale } = useI18n()
  const route = useRoute()
  const { useContents } = useB10cksApi()

  const vid = typeof route.query.b10cks_vid === 'string' ? route.query.b10cks_vid : 'published'
  const { data: entries } = await useContents<B10cksChangelogEntry>(
    {
      vid,
      filter: { content_type: 'changelogEntry' },
      language_iso: locale.value,
      sort: ['-content.date'],
      per_page: 100,
    },
    {
      key: `changelog-entries-${locale.value}-${vid}`,
      allPages: true,
      // The delivery API left-joins the published version, so unpublished
      // drafts still appear as rows — drop them unless previewing.
      transform: (items) =>
        vid === 'published' ? items.filter((item) => Boolean(item.published_at)) : items,
    }
  )

  return { entries }
}
