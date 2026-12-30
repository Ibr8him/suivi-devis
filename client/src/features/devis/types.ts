export type Statut = 'brouillon' | 'envoyé' | 'accepté' | 'refusé'

export type Devis = {
  id: number
  client: string
  date: string
  montantCentimes: number
  statut: Statut
}