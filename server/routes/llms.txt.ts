import { ApiClient } from '@b10cks/client'

export function createSitemapClient(runtimeConfig: SitemapRuntimeConfig) {
  const accessToken = runtimeConfig.b10cks?.accessToken || ''
  const apiUrl = runtimeConfig.b10cks?.apiUrl || 'https://api.b10cks.com/api'

  return new ApiClient({
    token: accessToken,
    baseUrl: apiUrl,
  })
}

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  const client = createSitemapClient(runtimeConfig)
  const response = await client.get('contents/_llms')

  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  setResponseHeader(event, 'cache-control', 'max-age=180, s-maxage=86400, public')

  return response?.data?.content?.content || ''
})
