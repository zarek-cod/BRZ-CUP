import { z } from 'zod/mini'

export const apiPrefix = '/api'
export const healthRoute = '/health'
export const healthPath = `${apiPrefix}${healthRoute}`

export const healthQuerySchema = z.array(z.string()).check(z.maxLength(0))

export const healthResponseSchema = z.strictObject({
  ok: z.literal(true),
  data: z.strictObject({ status: z.literal('ok') }),
})

export const apiErrorSchema = z.strictObject({
  ok: z.literal(false),
  error: z.strictObject({
    code: z.enum([
      'INVALID_REQUEST',
      'NOT_FOUND',
      'CONFIGURATION_ERROR',
      'INTERNAL_ERROR',
    ]),
    message: z.string(),
  }),
})

export type HealthResponse = z.infer<typeof healthResponseSchema>
export type ApiError = z.infer<typeof apiErrorSchema>
