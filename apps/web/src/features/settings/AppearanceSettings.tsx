import { useEffect, useRef, useState } from 'react'
import { ConfirmDialog } from '../../components/dialogs/Modal.tsx'
import { Toast } from '../../components/feedback/Feedback.tsx'
import { SelectField } from '../../components/forms/Fields.tsx'
import { Button } from '../../components/ui/Button.tsx'
import { Card } from '../../components/ui/Card.tsx'
import {
  useVisualPreferences,
  type EffectLevel,
} from '../../effects/VisualPreferences.tsx'

export function AppearanceSettings() {
  const { preference, level, changePreference } = useVisualPreferences()
  const [confirming, setConfirming] = useState(false)
  const [notice, setNotice] = useState<{ message: string } | null>(null)
  const reset = useRef<HTMLButtonElement>(null)
  const select = useRef<HTMLSelectElement>(null)

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 4500)
    return () => window.clearTimeout(timer)
  }, [notice])

  function save(next: EffectLevel) {
    const stored = changePreference(next)
    setNotice({
      message: stored
        ? 'Preferencia guardada en este navegador.'
        : 'Preferencia aplicada a esta sesión.',
    })
  }

  return (
    <Card
      id="ajustes"
      tabIndex={-1}
      className="admin-panel"
      aria-labelledby="ajustes-titulo"
    >
      <div>
        <h2 id="ajustes-titulo">Ajustes visuales</h2>
        <p>La preferencia se aplica a este navegador.</p>
      </div>
      <div className="settings-controls">
        <SelectField
          ref={select}
          label="Nivel de efectos"
          value={preference}
          onChange={(event) => {
            const value = event.target.value
            if (value === 'full' || value === 'reduced' || value === 'off')
              save(value)
          }}
        >
          <option value="full">Completo</option>
          <option value="reduced">Reducido</option>
          <option value="off">Desactivado</option>
        </SelectField>
        <Button
          ref={reset}
          disabled={preference === 'full'}
          onClick={() => setConfirming(true)}
        >
          Restablecer efectos
        </Button>
      </div>
      {preference === 'full' && level === 'reduced' && (
        <p>Se aplica la preferencia de movimiento reducido del sistema.</p>
      )}
      <ConfirmDialog
        open={confirming}
        title="¿Restablecer efectos visuales?"
        confirmLabel="Restablecer"
        returnFocus={() =>
          preference === 'full' ? select.current : reset.current
        }
        onClose={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false)
          save('full')
        }}
      >
        Se restaurará el nivel de efectos predeterminado de este navegador.
      </ConfirmDialog>
      <Toast message={notice?.message ?? ''} />
    </Card>
  )
}
