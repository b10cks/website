import type { IBContent } from '@b10cks/client'
import { createB10cksDataApi } from '@b10cks/client'

import {
  buildLocalizedPath,
  createSitemapClient,
  escapeXml,
  resolveSiteUrl,
  toAbsoluteUrl,
} from '../utils/sitemap'

const FEED_LOCALE = 'en'
const FEED_LIMIT = 50

type ChangelogEntryContent = {
  title?: string
  teaser?: string
  date?: string
  categories?: string[]
}

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  const siteUrl = resolveSiteUrl(runtimeConfig)
  const api = createB10cksDataApi(createSitemapClient(runtimeConfig))

  let entries: IBContent<ChangelogEntryContent>[] = []
  try {
    entries = await api.getContents<ChangelogEntryContent>({
      vid: 'published',
      filter: { content_type: 'changelogEntry' },
      language_iso: FEED_LOCALE,
      sort: ['-content.date'],
      per_page: FEED_LIMIT,
    })
  } catch {
    // No changelog entries yet — serve an empty feed.
  }

  // The delivery API left-joins the published version, so drafts still appear
  // as rows — keep only actually published entries in the feed.
  entries = entries.filter((entry) => Boolean(entry.published_at))

  const channelLink =
    toAbsoluteUrl(
      buildLocalizedPath(entries[0]?.full_slug.split('/').slice(0, -1).join('/'), FEED_LOCALE),
      siteUrl
    ) || siteUrl

  const items = entries
    .map((entry) => {
      const link = toAbsoluteUrl(buildLocalizedPath(entry.full_slug, FEED_LOCALE), siteUrl)
      if (!link) {
        return ''
      }

      const pubDate = entry.content.date || entry.published_at
      return [
        '    <item>',
        '      <title>' + escapeXml(entry.content.title || entry.name) + '</title>',
        '      <link>' + escapeXml(link) + '</link>',
        '      <guid isPermaLink="true">' + escapeXml(link) + '</guid>',
        entry.content.teaser
          ? '      <description>' + escapeXml(entry.content.teaser) + '</description>'
          : '',
        pubDate ? '      <pubDate>' + new Date(pubDate).toUTCString() + '</pubDate>' : '',
        ...(entry.content.categories ?? []).map(
          (category) => '      <category>' + escapeXml(category) + '</category>'
        ),
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n')
    })
    .filter(Boolean)
    .join('\n')

  setResponseHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  setResponseHeader(event, 'cache-control', 'max-age=180, s-maxage=86400, public')

  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n' +
    '  <channel>\n' +
    '    <title>b10cks Changelog</title>\n' +
    (channelLink ? '    <link>' + escapeXml(channelLink) + '</link>\n' : '') +
    '    <description>Product updates, improvements and fixes for b10cks CMS.</description>\n' +
    '    <language>' +
    FEED_LOCALE +
    '</language>\n' +
    (siteUrl
      ? '    <atom:link href="' +
        escapeXml(new URL('/changelog.xml', siteUrl).toString()) +
        '" rel="self" type="application/rss+xml"/>\n'
      : '') +
    items +
    '\n  </channel>\n' +
    '</rss>'
  )
})
