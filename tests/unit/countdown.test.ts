import { describe, expect, it } from 'vitest'
import { getCountdown } from '../../apps/web/src/components/ui/countdown.ts'

describe('cuenta regresiva', () => {
  it('calcula días, horas, minutos y segundos a partir de instantes', () => {
    expect(getCountdown(183_845_000, 0)).toEqual({
      days: 2,
      hours: 3,
      minutes: 4,
      seconds: 5,
    })
  })
  it('no muestra segundos negativos ni marca cero antes de tiempo', () => {
    expect(getCountdown(1000, 999).seconds).toBe(1)
    expect(getCountdown(1000, 1500)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    })
  })
})
