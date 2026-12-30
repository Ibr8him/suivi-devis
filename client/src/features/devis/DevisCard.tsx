import type { Devis } from './types'
import StatutBadge from './StatutBadge'
type DevisCardProps = {
  devis: Devis
}

export default function DevisCard({ devis }: DevisCardProps) {
    return (
    <li>
        <h2>{devis.client}</h2>
            <p>Date : {devis.date}</p>
            <p>Montant : {(devis.montantCentimes / 100).toFixed(2)} €</p>
            <StatutBadge statut={devis.statut} />   

  </li>
    )
}