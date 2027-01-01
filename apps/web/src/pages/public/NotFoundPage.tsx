import { HomeLink } from '../../components/navigation/HomeLink.tsx'
import { PageHeading } from '../../components/ui/PageHeading.tsx'

export default function NotFoundPage() {
  return (
    <div className="container page-section">
      <title>Página no encontrada | BRZ CUP</title>
      <PageHeading
        title="Página no encontrada"
        description="Puede que la dirección haya cambiado."
      />
      <HomeLink />
    </div>
  )
}
