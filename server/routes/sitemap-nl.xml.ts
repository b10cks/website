import {
  fetchSitemapEntries,
  filterSitemapEntries,
  renderUrlSet,
  resolveSiteUrl,
} from '../utils/sitemap'

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  const siteUrl = resolveSiteUrl(runtimeConfig)

  const sitemapEntries = await fetchSitemapEntries('nl', runtimeConfig)
  const entries = filterSitemapEntries(sitemapEntries, siteUrl, 'nl')
  const xml = renderUrlSet(entries, siteUrl)

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setResponseHeader(event, 'cache-control', 'max-age=180, s-maxage=86400, public')

  return send(event, xml)
})
