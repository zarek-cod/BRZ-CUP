import { useId } from 'react'

export function ProgressBar({
  current,
  total,
}: {
  current: number
  total: number
}) {
  const labelId = useId()
  return (
    <div className="progress">
      <span id={labelId}>
        Etapa {current} de {total}
      </span>
      <progress aria-labelledby={labelId} value={current} max={total} />
    </div>
  )
}
