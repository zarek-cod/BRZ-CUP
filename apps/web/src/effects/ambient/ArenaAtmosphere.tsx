import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useVisualPreferences } from '../VisualPreferences.tsx'
import { MetalGlints } from '../glow/MetalGlints.tsx'
import { useAmbientActivity } from './useAmbientActivity.ts'

const ParticleField = lazy(() => import('../particles/ParticleField.tsx'))

export function ArenaAtmosphere() {
  const ref = useRef<HTMLDivElement>(null)
  const { level } = useVisualPreferences()
  const active = useAmbientActivity(ref, level === 'full')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    if (!active || hydrated) return
    if (
      typeof window.requestIdleCallback === 'function' &&
      typeof window.cancelIdleCallback === 'function'
    ) {
      const id = window.requestIdleCallback(() => setHydrated(true), {
        timeout: 1500,
      })
      return () => window.cancelIdleCallback(id)
    }
    const timer = window.setTimeout(() => setHydrated(true), 500)
    return () => window.clearTimeout(timer)
  }, [active, hydrated])

  return (
    <div
      ref={ref}
      className="arena-atmosphere"
      data-active={active}
      aria-hidden="true"
    >
      <img
        className="arena-atmosphere__photo"
        src="/images/arena-1600.webp"
        srcSet="/images/arena-820.webp 820w, /images/arena-1600.webp 1600w"
        sizes="100vw"
        alt=""
        fetchPriority="high"
        width={1600}
        height={800}
      />
      <div className="arena-atmosphere__shade" />
      <div className="arena-atmosphere__light" />
      <MetalGlints />
      {active && hydrated && (
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
      )}
    </div>
  )
}
