import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { FileField, TextField } from '../../components/forms/Fields.tsx'
import { Alert } from '../../components/feedback/Feedback.tsx'
import { Button } from '../../components/ui/Button.tsx'
import { Card } from '../../components/ui/Card.tsx'
import { ProgressBar } from '../../components/ui/ProgressBar.tsx'

const steps = ['Equipo y logo', 'Jugadores', 'Contacto', 'Revisión'] as const
type Step = (typeof steps)[number]

function PreviewFields({ step }: { step: Step }) {
  switch (step) {
    case 'Equipo y logo':
      return (
        <fieldset disabled className="form-grid">
          <legend className="visually-hidden">
            Campos previstos del equipo
          </legend>
          <TextField
            label="Nombre del equipo"
            placeholder="Nombre"
            autoComplete="off"
          />
          <TextField
            label="TAG del equipo"
            placeholder="TAG"
            autoComplete="off"
          />
          <div className="form-grid__wide">
            <FileField
              label="Logo del equipo"
              accept="image/png"
              hint="Formato previsto PNG, hasta 1 MB según requisitos actuales."
            />
          </div>
        </fieldset>
      )
    case 'Jugadores':
      return (
        <div className="player-fields">
          {[
            'Titular 1',
            'Titular 2',
            'Titular 3',
            'Titular 4',
            'Suplente 1',
            'Suplente 2',
          ].map((label) => (
            <fieldset disabled className="form-grid" key={label}>
              <legend>{label}</legend>
              <TextField label="Nick" autoComplete="off" />
              <TextField label="ID de jugador" autoComplete="off" />
            </fieldset>
          ))}
        </div>
      )
    case 'Contacto':
      return (
        <fieldset disabled className="form-grid">
          <legend className="visually-hidden">
            Campos previstos de contacto
          </legend>
          <TextField label="Nombre del capitán" autoComplete="name" />
          <TextField
            label="WhatsApp del capitán"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            hint="Incluye el código de país en la inscripción real."
          />
          <TextField
            label="Contacto alternativo (opcional)"
            type="tel"
            inputMode="tel"
          />
        </fieldset>
      )
    case 'Revisión':
      return (
        <Alert title="Envío pendiente de habilitación">
          Aquí podrás revisar los datos antes de enviar la inscripción cuando se
          habilite el registro.
        </Alert>
      )
  }
}

export function RegistrationSteps() {
  const [index, setIndex] = useState(0)
  const active = steps[index] ?? steps[0]
  const heading = useRef<HTMLHeadingElement>(null)
  const last = index === steps.length - 1

  function visit(step: number) {
    setIndex(step)
    if (heading.current && step !== index) {
      // Focus after React has painted the selected step.
      requestAnimationFrame(() => heading.current?.focus())
    }
  }

  return (
    <div className="registration-layout">
      <aside className="registration-steps" aria-label="Etapas de inscripción">
        <ProgressBar current={index + 1} total={steps.length} />
        <ol>
          {steps.map((step, stepIndex) => (
            <li key={step}>
              <Button
                variant="ghost"
                aria-current={stepIndex === index ? 'step' : undefined}
                onClick={() => visit(stepIndex)}
              >
                <span aria-hidden="true" className="step-index">
                  {stepIndex + 1}
                </span>
                {step}
              </Button>
            </li>
          ))}
        </ol>
      </aside>
      <Card className="form-panel" aria-labelledby="etapa-titulo">
        <h2 id="etapa-titulo" ref={heading} tabIndex={-1}>
          {active}
        </h2>
        <PreviewFields step={active} />
        <div className="actions form-panel__actions">
          <Button disabled={index === 0} onClick={() => visit(index - 1)}>
            <ArrowLeft size={17} aria-hidden="true" /> Anterior
          </Button>
          {last ? (
            <Button variant="primary" disabled>
              Enviar inscripción
            </Button>
          ) : (
            <Button variant="primary" onClick={() => visit(index + 1)}>
              Siguiente <ArrowRight size={17} aria-hidden="true" />
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}
