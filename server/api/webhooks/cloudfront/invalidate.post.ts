import { CloudFrontClient, CreateInvalidationCommand } from '@aws-sdk/client-cloudfront'

export default defineEventHandler(async (event) => {
  const { cloudfrontWebhookSecret, cloudfrontDistributionId } = useRuntimeConfig()
  const rawBody = await readRawBody(event)

  if (cloudfrontWebhookSecret?.trim()) {
    const secret = getHeader(event, 'x-webhook-secret') ?? ''
    if (secret !== cloudfrontWebhookSecret.trim()) {
      throw createError({ statusCode: 401, statusMessage: 'Unauthorized.' })
    }
  }

  const body = JSON.parse(rawBody ?? '{}') as { slug?: string; paths?: string[] }

  let paths: string[]

  if (body.paths?.length) {
    paths = body.paths
  } else if (body.slug) {
    const slug = body.slug.replace(/^\/+/, '')
    paths = [`/${slug}`]
  } else {
    throw createError({ statusCode: 400, statusMessage: 'Provide slug or paths.' })
  }

  if (!cloudfrontDistributionId?.trim()) {
    throw createError({ statusCode: 500, statusMessage: 'CloudFront distribution not configured.' })
  }

  const client = new CloudFrontClient({})

  const result = await client.send(
    new CreateInvalidationCommand({
      DistributionId: cloudfrontDistributionId.trim(),
      InvalidationBatch: {
        CallerReference: `webhook-${Date.now()}`,
        Paths: { Quantity: paths.length, Items: paths },
      },
    })
  )

  setResponseStatus(event, 202)

  return {
    ok: true,
    invalidationId: result.Invalidation?.Id,
    paths,
  }
})
