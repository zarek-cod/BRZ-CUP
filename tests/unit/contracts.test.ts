import {
  apiErrorSchema,
  healthQuerySchema,
  healthResponseSchema,
} from '@brz-cup/contracts'
import { describe, expect, it } from 'vitest'

describe('contratos de la API', () => {
  it('acepta una respuesta de disponibilidad válida', () => {
    expect(
      healthResponseSchema.safeParse({ ok: true, data: { status: 'ok' } })
        .success,
    ).toBe(true)
  })

  it('rechaza estados inválidos y campos ajenos al contrato', () => {
    expect(
      healthResponseSchema.safeParse({ ok: true, data: { status: 'ready' } })
        .success,
    ).toBe(false)
    expect(
      healthResponseSchema.safeParse({
        ok: true,
        data: { status: 'ok', internal: true },
      }).success,
    ).toBe(false)
  })

  it('exige códigos de error conocidos y no admite parámetros de disponibilidad', () => {
    expect(
      apiErrorSchema.safeParse({
        ok: false,
        error: { code: 'OTHER', message: '' },
      }).success,
    ).toBe(false)
    expect(healthQuerySchema.safeParse([]).success).toBe(true)
    expect(healthQuerySchema.safeParse(['extra']).success).toBe(false)
  })
})
