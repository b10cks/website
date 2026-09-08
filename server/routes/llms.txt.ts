import { createSitemapClient } from '../utils/sitemap'

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  const client = createSitemapClient(runtimeConfig)

  let content = ''
  try {
    const response = (await client.get('contents/_llms')) as {
      data?: { content?: { content?: string } }
    }
    content = response?.data?.content?.content || ''
  } catch {
    // _llms content entry not yet created in this space
  }

  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  setResponseHeader(event, 'cache-control', 'max-age=180, s-maxage=86400, public')

  return content
})
