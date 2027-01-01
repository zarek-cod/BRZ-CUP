import { z } from 'zod'

const environmentSchema = z.object({
  APP_ENV: z.enum(['development', 'test', 'production']).default('production'),
})

export type ApiBindings = { APP_ENV?: string }

export function readApiEnvironment(bindings: ApiBindings | undefined) {
  return environmentSchema.safeParse(bindings ?? {})
}
