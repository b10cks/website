import type { B10cksBlogEntry } from '~/b10cks/types'

export type { B10cksBlogEntry }

export async function useBlogEntries() {
  const { locale } = useI18n()
  const route = useRoute()
  const { useContents } = useB10cksApi()

  const vid = typeof route.query.b10cks_vid === 'string' ? route.query.b10cks_vid : 'published'
  const { data: entries } = await useContents<B10cksBlogEntry>(
    {
      vid,
      filter: { content_type: 'blogEntry' },
      language_iso: locale.value,
      sort: ['-content.date'],
      per_page: 100,
    },
    {
      key: `blog-entries-${locale.value}-${vid}`,
      allPages: true,
      // The delivery API left-joins the published version, so unpublished
      // drafts still appear as rows — drop them unless previewing.
      transform: (items) =>
        vid === 'published' ? items.filter((item) => Boolean(item.published_at)) : items,
    }
  )

  return { entries }
}
