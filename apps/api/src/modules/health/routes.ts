import {
  healthQuerySchema,
  healthRoute,
  type HealthResponse,
} from '@brz-cup/contracts'
import { Hono } from 'hono'
import { apiError } from '../../errors/api-error.ts'

export const healthRoutes = new Hono().get(healthRoute, (context) => {
  const queryKeys = [...new URL(context.req.url).searchParams.keys()]
  if (!healthQuerySchema.safeParse(queryKeys).success) {
    return context.json(apiError('INVALID_REQUEST'), 400)
  }

  const body: HealthResponse = { ok: true, data: { status: 'ok' } }
  return context.json(body)
})
