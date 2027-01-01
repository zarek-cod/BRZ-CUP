import type { ReactNode } from 'react'

export function PageShell({
  children,
  header,
  footer,
  className = '',
}: {
  children: ReactNode
  header?: ReactNode
  footer?: ReactNode
  className?: string
}) {
  return (
    <div className={`page-shell ${className}`}>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      {header}
      <main id="contenido" className="page-content" tabIndex={-1}>
        {children}
      </main>
      {footer ?? (
        <footer className="page-footer">
          <Copyright />
        </footer>
      )}
    </div>
  )
}

export function Copyright() {
  return (
    <small className="software-credit">
      Software © 2027 ZAREK DEV · BRZ CUP
    </small>
  )
}
