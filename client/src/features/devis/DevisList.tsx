import type { Devis } from './types'
import DevisCard from './DevisCard'

const devisListe: Devis[] = [
  { id: 1, client: 'Client A', date: '2023-01-01', montantCentimes: 100000, statut: 'envoyé' },
  { id: 2, client: 'Client B', date: '2023-02-15', montantCentimes: 200000, statut: 'accepté' },
  { id: 3, client: 'Client C', date: '2023-03-10', montantCentimes: 150000, statut: 'refusé' },
]

export default function DevisList() {
  return (
    <ul>
         {devisListe.map((devis) => (
             <DevisCard key={devis.id} devis={devis} />
            ))}
    </ul>
  )
}