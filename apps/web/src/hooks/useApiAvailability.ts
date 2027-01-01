import { useEffect, useState } from 'react'
import { checkApiAvailability } from '../services/health.ts'

export function useApiAvailability() {
  const [status, setStatus] = useState<
    'checking' | 'available' | 'unavailable'
  >('checking')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    void checkApiAvailability(controller.signal).then(
      () => {
        if (!controller.signal.aborted) setStatus('available')
      },
      () => {
        if (!controller.signal.aborted) setStatus('unavailable')
      },
    )
    return () => controller.abort()
  }, [attempt])

  function retry() {
    if (status === 'checking') return
    setStatus('checking')
    setAttempt((previous) => previous + 1)
  }

  return { status, retry }
}
