// Avis Google réels, cités sans retouche. N'ajouter ici qu'un avis publié sur
// la fiche Google (voir GOOGLE_REVIEWS dans src/lib/site.ts).
// Seuls les avis de clients site sont affichés : l'avis sur les formations
// (LiveCampus) compte dans GOOGLE_REVIEWS.nombre mais n'est pas cité ici.
export interface Testimonial {
  id: number
  name: string
  context: string
  text: string
}

export const testimonials: Testimonial[] = [
  {
    id: 2,
    name: 'Alexandre Brincat',
    context: 'Garage, Montauban et Castelsarrasin (82). Décembre 2026',
    text: `Pierre m'a fait le site du garage de Montauban et Castelsarrasin, nickel.

Simple, ça marche bien sur le téléphone et les clients trouvent direct mes horaires et mon numéro.

Toujours dispo quand j'ai une question, et pas de prix exorbitants.

Je recommande !`,
  },
  {
    id: 3,
    name: 'Simona Darcheville',
    context: 'Psychologue, Plonéour-Lanvern (29). Décembre 2026',
    text: `Il y a des collaborations qui semblent simples et naturelles dès les premiers échanges.

Pierre a su très rapidement comprendre mon univers, cerner mes attentes et les traduire avec justesse. J’ai particulièrement apprécié son écoute, sa réactivité, la pertinence de ses conseils et le soin apporté à chaque détail.

Merci Pierre pour la qualité de ton travail, ton implication et la belle énergie que tu mets dans ce que tu fais.

Je recommande chaleureusement Lanterne Web !`,
  },
  {
    id: 1,
    name: 'Florian Fabre',
    context: 'Fabricant de cosmétiques, Graulhet (81). Mars 2025',
    text: "Un site internet réalisé avec professionnalisme, très facile d'utilisation. Le rendu est parfait et la clientèle a pu commander mes produits sans difficulté. Je recommande Pierre pour la création de vos sites internet.",
  },
]
