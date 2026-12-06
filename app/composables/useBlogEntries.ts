import type { B10cksBlogEntry } from '~/b10cks/types'

export type { B10cksBlogEntry }

export async function useBlogEntries() {
  const { locale } = useI18n()
  const { version } = useContentVersion()
  const { useContents } = useB10cksApi()

  const vid = version.value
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
      // Lists only need the teaser fields, so bodies and SEO meta stay out of the payload.
      transform: (items) =>
        (vid === 'published' ? items.filter((item) => Boolean(item.published_at)) : items).map(
          (item) => ({ ...item, content: { ...item.content, body: undefined, meta: undefined } })
        ),
    }
  )

  return { entries }
}
