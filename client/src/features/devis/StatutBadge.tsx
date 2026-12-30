import type { Statut } from './types'

type StatutBadgeProps = {
  statut: Statut
}

const couleurs: Record<Statut, string> = {
  brouillon: '#4b5563',
  envoyé: '#1d4ed8',
  accepté: '#15803d',
  refusé: '#b91c1c',
}

export default function StatutBadge({ statut }: StatutBadgeProps) {
  return (
    <span style={{ backgroundColor: couleurs[statut], color: 'white', padding: '0.2em 0.5em', borderRadius: '0.2em' }}>
      {statut}
    </span>
  )
}