import { TournamentHero } from '../../features/tournaments/TournamentHero.tsx'
import { TournamentInfo } from '../../features/tournaments/TournamentInfo.tsx'

export function HomePage() {
  return (
    <>
      <title>BRZ CUP | Torneo eSports</title>
      <TournamentHero />
      <TournamentInfo />
    </>
  )
}
