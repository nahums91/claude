/**
 * Logique des commandes et des dates. Rien à modifier ici : tout se règle
 * dans src/config/reglages.ts.
 */
import {
  ventesOuvertes,
  contact,
  liensStripe,
  dates,
  identite,
  hebergeur,
  suivi,
  ebook,
} from '../config/reglages';

/** Instant (en millisecondes) du minuit de Paris qui suit un jour donné ('AAAA-MM-JJ'). */
export function minuitParisApres(jour: string): number {
  const [a, m, j] = jour.split('-').map(Number);
  // Minuit du lendemain, à l'heure de Paris : on part de l'heure UTC et on
  // corrige avec le décalage réel de Paris ce jour-là (hiver +1 h, été +2 h).
  const utc = Date.UTC(a, m - 1, j + 1, 0, 0, 0);
  const decalage = decalageParis(utc);
  return utc - decalage;
}

function decalageParis(instant: number): number {
  const parties = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(instant));
  const v = (t: string) => Number(parties.find((p) => p.type === t)?.value);
  const local = Date.UTC(v('year'), v('month') - 1, v('day'), v('hour'), v('minute'));
  return local - instant;
}

/** Fin du prix de lancement de l'e-book (minuit, heure de Paris). */
export const FIN_LANCEMENT_EBOOK = minuitParisApres(dates.finLancementEbook);
/** Fin de l'offre « e-book offert » et du Suivi à 117 € (minuit, heure de Paris). */
export const FIN_OFFRE = minuitParisApres(dates.finOffre);

export type Bouton = {
  href: string;
  libelle: string;
  /** Lien utilisé tant que l'offre de lancement court (le navigateur le pose). */
  lienPendantOffre?: string;
  /** Pour l'e-book : lien utilisé tant que le prix de lancement court. */
  lienPendantLancement?: string;
  ferme: boolean;
};

function mailto(sujet: string) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(sujet)}`;
}

/** Bouton de commande : lien Stripe si les ventes sont ouvertes, sinon e-mail. */
function bouton(sujet: string, libelle: string, lien: string, extra: Partial<Bouton> = {}): Bouton {
  if (!ventesOuvertes) return { href: mailto(sujet), libelle: 'M’écrire', ferme: true };
  return { href: lien, libelle, ferme: false, ...extra };
}

const maintenant = Date.now();
const offreEncore = maintenant < FIN_OFFRE;
const lancementEbookEncore = maintenant < FIN_LANCEMENT_EBOOK;

export const boutons = {
  suivi: () =>
    bouton(suivi.nom, suivi.bouton, liensStripe.stripeSuivi, {
      lienPendantOffre: offreEncore && liensStripe.stripeSuiviLancement ? liensStripe.stripeSuiviLancement : undefined,
    }),
  essentiel: (libelle: string) => bouton('Essentiel', libelle, liensStripe.stripeEssentiel),
  cv: (sujet: string, libelle: string) => bouton(sujet, libelle, liensStripe.stripeCv),
  entretien: (sujet: string, libelle: string) => bouton(sujet, libelle, liensStripe.stripeEntretien),
  ebook: () =>
    bouton(`E-book ${ebook.titre}`, ebook.bouton, liensStripe.stripeEbook, {
      lienPendantLancement:
        lancementEbookEncore && liensStripe.stripeEbookLancement ? liensStripe.stripeEbookLancement : undefined,
    }),
};

/** Attributs HTML à poser sur un lien de commande. */
export function attributsBouton(b: Bouton) {
  return {
    href: b.href,
    'data-lien-offre': b.lienPendantOffre,
    'data-lien-lancement': b.lienPendantLancement,
  };
}

/** Champ à compléter : la valeur, ou le libellé entre crochets s'il est vide. */
export function champ(valeur: string, libelle: string) {
  return valeur.trim() ? valeur : `[${libelle}]`;
}

/**
 * Vérification bloquante, appelée à la compilation : si les ventes sont
 * ouvertes, aucun champ légal ni lien de commande ne doit manquer.
 * Retourne la liste des problèmes, en français.
 */
export function problemesVentes(): string[] {
  if (!ventesOuvertes) return [];
  const p: string[] = [];
  const legal: [string, string][] = [
    [identite.adresse, 'adresse de domiciliation (identite.adresse)'],
    [identite.telephone, 'téléphone (identite.telephone)'],
    [identite.mediateur, 'médiateur de la consommation (identite.mediateur)'],
    [identite.dateCgv, 'date de mise en ligne des CGV (identite.dateCgv)'],
    [hebergeur.telephone, 'téléphone de l’hébergeur (hebergeur.telephone)'],
  ];
  for (const [v, nom] of legal) if (!v.trim()) p.push(`Champ légal manquant : ${nom}.`);
  if (identite.encadreGaranties.length === 0)
    p.push('Champ légal manquant : encadré de l’article D. 211-3 (identite.encadreGaranties).');

  const liens: [keyof typeof liensStripe, boolean][] = [
    ['stripeSuiviLancement', offreEncore],
    ['stripeSuivi', true],
    ['stripeEssentiel', true],
    ['stripeCv', true],
    ['stripeEntretien', true],
    ['stripeEbookLancement', lancementEbookEncore],
    ['stripeEbook', true],
  ];
  for (const [cle, requis] of liens) {
    const v = liensStripe[cle].trim();
    if (requis && !v) p.push(`Lien de commande vide : ${cle}.`);
    else if (v && !/^https:\/\/[^\s[\]]+$/.test(v)) p.push(`Lien de commande invalide (doit commencer par https://) : ${cle}.`);
  }
  return p;
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** '2027-01-05' → '5 janvier 2027' ; le 1er du mois s'écrit « 1er ». decalage : jours à ajouter. */
export function dateLongue(jour: string, decalage = 0): string {
  const [a, m, j] = jour.split('-').map(Number);
  const d = new Date(Date.UTC(a, m - 1, j + decalage));
  const n = d.getUTCDate();
  return `${n === 1 ? '1er' : n}\u00a0${MOIS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
