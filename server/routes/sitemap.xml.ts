import { renderSitemapIndex, resolveSiteUrl } from '../utils/sitemap'

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  const siteUrl = resolveSiteUrl(runtimeConfig)
  const xml = renderSitemapIndex(
    [
      '/sitemap-en.xml',
      '/sitemap-de.xml',
      '/sitemap-fr.xml',
      '/sitemap-it.xml',
      '/sitemap-es.xml',
      '/sitemap-pt.xml',
      '/sitemap-pl.xml',
      '/sitemap-nl.xml',
    ],
    siteUrl
  )

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setResponseHeader(event, 'cache-control', 'max-age=180, s-maxage=86400, public')

  return send(event, xml)
})
