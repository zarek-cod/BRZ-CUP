import type { MiddlewareHandler } from 'hono'
import { log } from '../infrastructure/logger.ts'

export const requestLog: MiddlewareHandler = async (context, next) => {
  const startedAt = performance.now()
  await next()
  log({
    event: 'api.request',
    status: context.res.status,
    durationMs: Math.round(performance.now() - startedAt),
  })
}
