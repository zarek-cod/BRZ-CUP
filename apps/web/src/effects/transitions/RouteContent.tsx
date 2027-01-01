import {
  Suspense,
  useEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react'
import { useLocation } from 'react-router'
import { PageSkeleton } from '../../components/feedback/Feedback.tsx'

export function RouteContent({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  return (
    <div className="route-content" key={pathname}>
      <Suspense fallback={<PageSkeleton />}>
        <RoutePosition previous={previous} />
        {children}
      </Suspense>
    </div>
  )
}

function RoutePosition({ previous }: { previous: RefObject<string> }) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const changed = pathname !== previous.current
    previous.current = pathname
    const section = hash && document.getElementById(hash.slice(1))
    if (section) {
      section.scrollIntoView()
      section.focus({ preventScroll: true })
    } else if (changed) {
      window.scrollTo(0, 0)
      document.getElementById('contenido')?.focus({ preventScroll: true })
    }
  }, [hash, pathname, previous])

  return null
}
