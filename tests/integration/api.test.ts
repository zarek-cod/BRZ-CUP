import {
  apiErrorSchema,
  healthPath,
  healthResponseSchema,
} from '@brz-cup/contracts'
import { describe, expect, it } from 'vitest'
import { createApi } from '../../apps/api/src/app.ts'

const api = createApi()

describe('API HTTP', () => {
  it('responde con el contrato de salud y cabeceras base', async () => {
    const response = await api.request(healthPath, undefined, {
      APP_ENV: 'test',
    })
    expect(response.status).toBe(200)
    expect(response.headers.get('cache-control')).toBe('no-store')
    expect(response.headers.get('x-content-type-options')).toBe('nosniff')
    expect(healthResponseSchema.parse(await response.json()).data.status).toBe(
      'ok',
    )
  })

  it.each([
    [`${healthPath}?extra=1`, 400, 'INVALID_REQUEST'],
    ['/api/desconocida', 404, 'NOT_FOUND'],
  ])('devuelve un error JSON en %s', async (path, status, code) => {
    const response = await api.request(path)
    expect(response.status).toBe(status)
    expect(apiErrorSchema.parse(await response.json()).error.code).toBe(code)
  })

  it('rechaza un entorno inválido sin revelar el valor recibido', async () => {
    const response = await api.request(healthPath, undefined, {
      APP_ENV: 'invalid-test',
    })
    expect(response.status).toBe(503)
    const body = apiErrorSchema.parse(await response.json())
    expect(body.error.code).toBe('CONFIGURATION_ERROR')
    expect(JSON.stringify(body)).not.toContain('invalid-test')
  })

  it('presenta un error genérico si un controlador falla', async () => {
    const failingApi = createApi().get('/test', () => {
      throw new Error('detalle interno de prueba')
    })
    const response = await failingApi.request('/test')
    expect(response.status).toBe(500)
    const body = apiErrorSchema.parse(await response.json())
    expect(body.error.code).toBe('INTERNAL_ERROR')
    expect(body.error.message).not.toContain('detalle interno de prueba')
  })
})
