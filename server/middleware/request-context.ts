import { randomUUID } from 'node:crypto'

import { requestContextStorage } from '../utils/request-context'

export default fromNodeMiddleware((req, _res, next) => {
  const requestId =
    (req.headers['x-amzn-requestid'] as string | undefined) ||
    (req.headers['x-request-id'] as string | undefined) ||
    randomUUID()

  requestContextStorage.run({ requestId }, next)
})
