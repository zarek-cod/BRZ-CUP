import type { ReactNode } from 'react'

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-shell">
      <main className="page-content">{children}</main>
      <footer className="page-footer">
        Software © 2027 ZAREK DEV · BRZ CUP
      </footer>
    </div>
  )
}
