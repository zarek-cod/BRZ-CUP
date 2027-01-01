import { ApiAvailability } from '../../components/feedback/ApiAvailability.tsx'

export function HomePage() {
  return (
    <>
      <img
        className="brand-logo"
        src="/branding/LOGO_BRZ.B.webp"
        alt="BRZ SPORT"
        width={2048}
        height={1116}
      />
      <h1>BRZ CUP</h1>
      <p className="page-description">Vista previa técnica de la Fase 01.</p>
      <ApiAvailability />
    </>
  )
}
