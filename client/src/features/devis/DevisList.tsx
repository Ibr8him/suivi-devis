type Statut = 'brouillon' | 'envoyé' | 'accepté' | 'refusé'

type Devis = {
  id: number
  client: string
  date: string
  montantCentimes: number
  statut: Statut
}

const devisListe: Devis[] = [
  { id: 1, client: 'Client A', date: '2023-01-01', montantCentimes: 100000, statut: 'envoyé' },
  { id: 2, client: 'Client B', date: '2023-02-15', montantCentimes: 200000, statut: 'accepté' },
  { id: 3, client: 'Client C', date: '2023-03-10', montantCentimes: 150000, statut: 'refusé' },
]

export default function DevisList() {
  return (
    <ul>
      {devisListe.map((devis) => (
        <li key={devis.id}>
          <h2>{devis.client}</h2>
          <p>Date : {devis.date}</p>
          <p>Montant : {(devis.montantCentimes / 100).toFixed(2)} €</p>
          <p>Statut : {devis.statut}</p>
        </li>
      ))}
    </ul>
  )
}