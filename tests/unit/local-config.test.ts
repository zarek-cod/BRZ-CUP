import { readLocalApiPort } from '@brz-cup/config/local'
import { describe, expect, it } from 'vitest'

describe('puerto de la API local', () => {
  it('acepta el valor por defecto y un puerto válido', () => {
    expect(readLocalApiPort(undefined)).toBe(8787)
    expect(readLocalApiPort('65535')).toBe(65535)
  })

  it.each(['', '0', '65536', '3.5', '1e3'])(
    'rechaza el valor inválido %j',
    (port) => {
      expect(() => readLocalApiPort(port)).toThrow(/BRZ_API_PORT/)
    },
  )
})
