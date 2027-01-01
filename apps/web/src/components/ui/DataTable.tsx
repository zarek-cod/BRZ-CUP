import type { ReactNode } from 'react'

export function DataTable({
  caption,
  columns,
  children,
  empty,
}: {
  caption: string
  columns: readonly string[]
  children?: ReactNode
  empty: ReactNode
}) {
  return (
    <div className="table-container">
      <table className="data-table">
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            {columns.map((name) => (
              <th key={name} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {children ?? (
            <tr>
              <td colSpan={columns.length}>{empty}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
