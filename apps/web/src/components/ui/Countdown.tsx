import { useEffect, useState } from 'react'
import { getCountdown } from './countdown.ts'

const units = {
  days: 'Días',
  hours: 'Horas',
  minutes: 'Min',
  seconds: 'Seg',
} as const
const unitKeys = ['days', 'hours', 'minutes', 'seconds'] as const

export function Countdown({ target }: { target: number | null }) {
  if (target === null || !Number.isFinite(target)) {
    return <TimerCells label="Fecha por anunciar" />
  }
  return <RunningCountdown key={target} target={target} />
}

function RunningCountdown({ target }: { target: number }) {
  const [now, setNow] = useState(Date.now)

  useEffect(() => {
    if (now >= target) return
    const timer = window.setTimeout(
      () => setNow(Date.now()),
      Math.min(1000, target - now),
    )
    return () => window.clearTimeout(timer)
  }, [now, target])

  const remaining = getCountdown(target, now)
  const label =
    now >= target
      ? 'Cuenta regresiva finalizada'
      : `${remaining.days} días, ${remaining.hours} horas, ${remaining.minutes} minutos y ${remaining.seconds} segundos`
  return <TimerCells label={label} remaining={remaining} />
}

function TimerCells({
  label,
  remaining,
}: {
  label: string
  remaining?: ReturnType<typeof getCountdown>
}) {
  return (
    <div className="countdown">
      <span className="visually-hidden" role="timer">
        {label}
      </span>
      {unitKeys.map((unit) => (
        <span className="countdown__cell" aria-hidden="true" key={unit}>
          <b>{remaining ? String(remaining[unit]).padStart(2, '0') : '––'}</b>
          <small>{units[unit]}</small>
        </span>
      ))}
    </div>
  )
}
