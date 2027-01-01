import { apiPrefix } from '@brz-cup/contracts'
import { Hono } from 'hono'
import { secureHeaders } from 'hono/secure-headers'
import { readApiEnvironment, type ApiBindings } from './config/env.ts'
import { apiError } from './errors/api-error.ts'
import { log } from './infrastructure/logger.ts'
import { requestLog } from './middleware/request-log.ts'
import { healthRoutes } from './modules/health/routes.ts'

export function createApi() {
  const app = new Hono<{ Bindings: ApiBindings }>()

  app.use(secureHeaders())
  app.use(requestLog)
  app.use(async (context, next) => {
    context.header('Cache-Control', 'no-store')
    if (!readApiEnvironment(context.env).success) {
      log({ event: 'api.error', code: 'CONFIGURATION_ERROR' })
      return context.json(apiError('CONFIGURATION_ERROR'), 503)
    }
    await next()
  })

  app.onError((_error, context) => {
    log({ event: 'api.error', code: 'INTERNAL_ERROR' })
    return context.json(apiError('INTERNAL_ERROR'), 500)
  })
  app.notFound((context) => context.json(apiError('NOT_FOUND'), 404))
  app.route(apiPrefix, healthRoutes)

  return app
}
