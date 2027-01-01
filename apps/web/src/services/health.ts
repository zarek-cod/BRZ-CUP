import { healthPath, healthResponseSchema } from '@brz-cup/contracts'

export async function checkApiAvailability(signal: AbortSignal) {
  const controller = new AbortController()
  const abort = () => controller.abort()
  if (signal.aborted) abort()
  else signal.addEventListener('abort', abort, { once: true })
  const timer = window.setTimeout(abort, 5000)

  try {
    const response = await fetch(healthPath, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
    if (
      !response.ok ||
      !healthResponseSchema.safeParse(await response.json()).success
    ) {
      throw new Error('La comprobación de disponibilidad falló.')
    }
  } finally {
    window.clearTimeout(timer)
    signal.removeEventListener('abort', abort)
  }
}
