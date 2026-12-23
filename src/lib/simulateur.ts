/** Calcul du simulateur, partagé par la page et par les tests. */
export const JOURS_PAR_MOIS = 260 / 12;

/** Nombre de jours de salaire pour rembourser le prix (arrondi supérieur). */
export function joursPourRembourser(prix: number, salaireMensuel: number): number {
  return Math.ceil(prix / (salaireMensuel / JOURS_PAR_MOIS));
}
