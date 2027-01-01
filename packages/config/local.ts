import { z } from 'zod'

export const localHost = '127.0.0.1'
export const webPort = 5173
export const previewPort = 4173

const apiPortSchema = z
  .string()
  .regex(/^\d{1,5}$/)
  .transform(Number)
  .pipe(z.number().int().min(1).max(65535))
  .optional()
  .transform((port) => port ?? 8787)

export function readLocalApiPort(value: string | undefined) {
  const result = apiPortSchema.safeParse(value)
  if (!result.success) {
    throw new Error('BRZ_API_PORT debe ser un puerto entero entre 1 y 65535.')
  }
  return result.data
}
