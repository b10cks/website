import { AsyncLocalStorage } from 'node:async_hooks'

interface RequestContext {
  requestId: string
}

export const requestContextStorage = new AsyncLocalStorage<RequestContext>()

export const getRequestContext = (): RequestContext | undefined => requestContextStorage.getStore()
