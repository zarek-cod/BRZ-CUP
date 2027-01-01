import { healthPath, healthResponseSchema } from '@brz-cup/contracts'

export async function checkApiAvailability(signal: AbortSignal) {
  const response = await fetch(healthPath, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.any([signal, AbortSignal.timeout(5000)]),
  })
  if (
    !response.ok ||
    !healthResponseSchema.safeParse(await response.json()).success
  ) {
    throw new Error('La comprobación de disponibilidad falló.')
  }
}
