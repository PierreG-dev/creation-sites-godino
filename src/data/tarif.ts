// Tarif : source unique. Un changement de prix se fait ici et nulle part ailleurs.

// Tarif normal, appliqué une fois les places de lancement prises.
export const TARIF_NORMAL = {
  mensuel: 80, // euros par mois
  baisseParClient: 16, // euros retirés au mensuel par client recommandé
  paliers: 5, // nombre de clients recommandés pour atteindre le dernier palier
} as const

// Tarif de lancement : réservé aux premiers clients, garanti à vie.
// Décrémenter `placesRestantes` à chaque signature. À 0, le tarif normal
// s'affiche partout au build suivant (les clients déjà signés gardent le leur).
export const LANCEMENT = {
  mensuel: 49,
  baisseParClient: 10,
  paliers: 5,
  places: 10,
  placesRestantes: 10,
} as const

export const LANCEMENT_ACTIF: boolean = LANCEMENT.placesRestantes > 0

// Tarif affiché sur le site.
export const TARIF: { mensuel: number; baisseParClient: number; paliers: number } =
  LANCEMENT_ACTIF ? LANCEMENT : TARIF_NORMAL

// Geste pour les créateurs d'entreprise : premiers mois sans mensuel.
// Volontairement discret : une ligne du contrat sur /offre, rien dans les heros.
export const CREATEUR = {
  moisOfferts: 3,
  ancienneteMaxMois: 12, // entreprise immatriculée depuis moins de 12 mois
} as const

export const MENTION_CREATEUR = `Les ${CREATEUR.moisOfferts} premiers mois sont offerts si votre entreprise a moins d'un an.`

export const MENTION_TVA = 'TVA non applicable, art. 293 B du CGI.'

export function euros(montant: number): string {
  return `${montant} €`
}

// Pas de compteur de places affiché : `placesRestantes` ne sert qu'à basculer
// vers le tarif normal.
export const MENTION_LANCEMENT = `Tarif garanti à vie pour mes ${LANCEMENT.places} premiers clients. Ensuite, le mensuel passe à ${euros(TARIF_NORMAL.mensuel)}.`

// Prix pour les metadatas (descriptions, JSON-LD), qui précisent le tarif de lancement.
export const PRIX_META = LANCEMENT_ACTIF
  ? `${euros(TARIF.mensuel)} par mois (tarif de lancement, garanti à vie)`
  : `${euros(TARIF.mensuel)} par mois`

export interface PalierParrainage {
  clients: number
  mensuel: number
}

// Lancement : 0 client : 49 €, 1 client : 39 €, ... 5 clients : 0 €
// Normal : 0 client : 80 €, 1 client : 64 €, ... 5 clients : 0 €
export const GRILLE_PARRAINAGE: PalierParrainage[] = Array.from(
  { length: TARIF.paliers + 1 },
  (_, clients) => ({
    clients,
    mensuel: Math.max(0, TARIF.mensuel - clients * TARIF.baisseParClient),
  }),
)

export const MENSUEL_MINIMUM = GRILLE_PARRAINAGE[GRILLE_PARRAINAGE.length - 1].mensuel
