import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

export type EffectLevel = 'full' | 'reduced' | 'off'
const storageKey = 'brz-cup:effects'
const motionQuery = '(prefers-reduced-motion: reduce)'

function readPreference(): EffectLevel {
  try {
    const value = window.localStorage.getItem(storageKey)
    if (value === 'reduced' || value === 'off') return value
  } catch {
    // The preference remains local to this session if storage is unavailable.
  }
  return 'full'
}

const VisualContext = createContext<{
  preference: EffectLevel
  level: EffectLevel
  changePreference: (preference: EffectLevel) => boolean
} | null>(null)

export function VisualPreferences({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState(readPreference)
  const [systemReduced, setSystemReduced] = useState(
    () => window.matchMedia?.(motionQuery).matches ?? false,
  )

  useEffect(() => {
    const media = window.matchMedia?.(motionQuery)
    if (!media) return
    function update(event: MediaQueryListEvent) {
      setSystemReduced(event.matches)
    }
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', update)
      return () => media.removeEventListener('change', update)
    }
    media.addListener(update)
    return () => media.removeListener(update)
  }, [])

  function changePreference(next: EffectLevel) {
    setPreference(next)
    try {
      window.localStorage.setItem(storageKey, next)
      return true
    } catch {
      return false
    }
  }

  const level = systemReduced && preference === 'full' ? 'reduced' : preference
  return (
    <VisualContext.Provider value={{ preference, level, changePreference }}>
      <div data-effects={level}>{children}</div>
    </VisualContext.Provider>
  )
}

export function useVisualPreferences() {
  const context = useContext(VisualContext)
  if (!context) throw new Error('No hay un controlador de efectos visuales.')
  return context
}
