import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useVisualPreferences } from '../VisualPreferences.tsx'

export function Reveal({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [entered, setEntered] = useState(false)
  const { level } = useVisualPreferences()

  useEffect(() => {
    if (
      entered ||
      level !== 'full' ||
      !ref.current ||
      typeof IntersectionObserver === 'undefined'
    )
      return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setEntered(true)
        observer.disconnect()
      },
      { threshold: 0.12 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [entered, level])

  return (
    <div ref={ref} className={className} data-reveal={entered}>
      {children}
    </div>
  )
}
