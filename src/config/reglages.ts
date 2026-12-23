/**
 * ============================================================================
 *  RÉGLAGES DU SITE NAHUM.APC : LE SEUL FICHIER À MODIFIER
 * ============================================================================
 *
 *  Tout ce que tu peux vouloir changer est ici : ventes, contact, identité,
 *  offres et prix, liens Stripe, e-book, simulateur, entreprises, témoignages,
 *  questions fréquentes. Les pages (accueil, CGV, mentions légales, simulateur)
 *  lisent toutes ce fichier : aucun prix n'est écrit ailleurs.
 *
 *  Règles simples :
 *  - un texte vide '' = information pas encore fournie. Les pages légales
 *    affichent alors un champ entre crochets, signalé, à compléter.
 *  - les prix sont des nombres, en euros (ex. 117).
 *  - les dates sont à l'heure de Paris. Ne change pas le format.
 *
 *  Sécurité : tant que `ventesOuvertes` vaut false, aucun bouton ne mène à un
 *  paiement. Les boutons affichent « M'écrire » et ouvrent un e-mail.
 *  Si tu passes `ventesOuvertes` à true alors qu'un champ légal ou un lien de
 *  commande manque, `npm run build` s'arrête avec un message en français.
 * ============================================================================
 */

/* ---------------------------------------------------------------------------
 * 1. Ventes
 * ------------------------------------------------------------------------- */
/** false : aucun paiement possible, les boutons ouvrent un e-mail. */
export const ventesOuvertes = false;

/* ---------------------------------------------------------------------------
 * 2. Contact et identité légale (CGV, mentions légales, rétractation)
 * ------------------------------------------------------------------------- */
export const contact = {
  email: 'snkcontent1@gmail.com',
};

export const identite = {
  nom: 'Nahum Sonkere',
  statut: 'entrepreneur individuel (EI)',
  nomCommercial: 'Nahum.Apc',
  siret: '988 923 264 00010',
  /** Adresse de domiciliation, en une ligne. */
  adresse: '',
  telephone: '',
  tva: 'TVA non applicable, art. 293 B du CGI',
  directeurPublication: 'Nahum Sonkere',
  /** Nom, adresse et site du médiateur de la consommation, en une ligne. */
  mediateur: '',
  /** Date de mise en ligne des CGV, ex. '6 janvier 2027'. */
  dateCgv: '',
  /**
   * Encadré officiel de l'article D. 211-3 du Code de la consommation, à coller
   * tel quel (un paragraphe par ligne du tableau).
   */
  encadreGaranties: [] as string[],
};

/** Hébergeur du site, pour les mentions légales. */
export const hebergeur = {
  texte: 'Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis, www.netlify.com',
  telephone: '',
};

/* ---------------------------------------------------------------------------
 * 3. Dates (heure de Paris)
 * ------------------------------------------------------------------------- */
export const dates = {
  /** Dernier jour du prix de lancement de l'e-book (14 €), inclus. */
  finLancementEbook: '2026-12-31',
  /** Dernier jour de l'offre « e-book offert » et du Suivi à 117 €, inclus. */
  finOffre: '2027-01-05',
  /** Textes affichés pour ces dates. */
  finOffreTexte: '5\u00a0janvier',
  apresOffreTexte: '6\u00a0janvier',
  apresLancementEbookTexte: '1er\u00a0janvier',
};

/* ---------------------------------------------------------------------------
 * 4. Liens de paiement Stripe (Payment Links)
 *
 *  Colle chaque lien entre les apostrophes, tel que Stripe te le donne
 *  (il commence par https://buy.stripe.com/ ou https://book.stripe.com/). Les étapes sont dans
 *  GUIDE-REGLAGES.md. Les liens ne servent que si `ventesOuvertes` vaut true.
 * ------------------------------------------------------------------------- */
export const liensStripe = {
  /** Suivi à 117 €, jusqu'au 5 janvier 2027 inclus. Après paiement : Cal.com (visio de restitution). */
  stripeSuiviLancement: '',
  /** Suivi à 197 €, à partir du 6 janvier 2027. Après paiement : Cal.com (visio de restitution). */
  stripeSuivi: '',
  /** Essentiel, 87 €. Après paiement : page /merci. */
  stripeEssentiel: '',
  /** Refonte du CV, 35 €. Après paiement : page /merci. */
  stripeCv: '',
  /** Préparation aux entretiens, 40 €. Après paiement : Cal.com (réservation de la séance). */
  stripeEntretien: '',
  /** E-book à 14 €, jusqu'au 31 décembre 2026. Après paiement : page de téléchargement. */
  stripeEbookLancement: '',
  /** E-book à 24 €, à partir du 1er janvier 2027. Après paiement : page de téléchargement. */
  stripeEbook: '',
};

/* ---------------------------------------------------------------------------
 * 5. Offres
 * ------------------------------------------------------------------------- */
export const suivi = {
  nom: 'Suivi',
  prixLancement: 117,
  prix: 197,
  badge: 'Recommandée',
  description: 'Un accompagnement pendant tes recherches, des documents aux entretiens, jusqu’à 12 mois.',
  /** Contenu dans le tableau des CGV. */
  contenuCgv:
    'Refonte du CV, de la lettre et du profil LinkedIn ; visio de restitution d’1 h avec préparation aux entretiens ; 1 visio individuelle par mois ; 1 visio collective par semaine ; accès au groupe privé',
  points: [
    'Refonte du CV, de la lettre et du profil LinkedIn sous 2 jours ouvrés',
    'Visio de restitution de 1 h et préparation aux entretiens',
    '1 visio individuelle par mois',
    '1 visio collective par semaine',
    'Accès au groupe privé',
  ],
  option: 'En option : visio individuelle supplémentaire à 35\u00a0€.',
  bouton: 'Choisir Suivi',
  apresBouton: 'Paiement sécurisé, puis tu réserves ta visio',
};

export const essentiel = {
  nom: 'Essentiel',
  prix: 87,
  description: 'La refonte complète de tes documents de candidature, sans visio.',
  contenuCgv: 'Refonte du CV, de la lettre et du profil LinkedIn, sans visio',
  points: [
    'Refonte du CV',
    'Refonte de la lettre de motivation',
    'Refonte du profil LinkedIn',
    'Livraison sous 5 jours ouvrés',
  ],
  bouton: 'Choisir Essentiel',
  apresBouton: 'Paiement sécurisé, puis tu envoies tes documents',
};

/** Prestations à l'unité. */
export const prestations = {
  cv: {
    nom: 'Refonte du CV',
    detail: 'Livraison sous 5 jours ouvrés',
    contenuCgv: 'Refonte du CV seul',
    prix: 35,
    bouton: 'Commander',
  },
  entretien: {
    nom: 'Préparation aux entretiens',
    detail: 'Simulation en visio de 1 h, avec ta fiche de poste',
    contenuCgv: 'Simulation en visio d’1 h, à partir de la fiche de poste',
    prix: 40,
    bouton: 'Réserver',
  },
};

/** Option du Suivi (pas de bouton de commande). */
export const visioSupplementaire = {
  nom: 'Visio supplémentaire',
  contenuCgv: 'Visio individuelle, en option du Suivi',
  prix: 35,
};

/* ---------------------------------------------------------------------------
 * 6. E-book
 * ------------------------------------------------------------------------- */
export const ebook = {
  titre: 'Dans l’esprit du recruteur',
  pages: 56,
  prixLancement: 14,
  prix: 24,
  contenuCgv: 'PDF de 56 pages',
  points: [
    'Ce que le recruteur regarde en premier',
    'Les 5 erreurs qui piègent ton CV face aux logiciels de tri',
    'La formule qui donne du poids à tes expériences',
    'Les prompts pour adapter ton CV à chaque offre',
  ],
  bouton: 'Obtenir l’e-book',
};
// La page de téléchargement et le lien du PDF ne sont PAS ici, car ce dépôt
// est public : ils se règlent dans les variables d'environnement Netlify
// (EBOOK_PAGE et EBOOK_PDF_URL). Voir GUIDE-REGLAGES.md.

/* ---------------------------------------------------------------------------
 * 7. Simulateur de salaire
 * ------------------------------------------------------------------------- */
export const simulateur = {
  min: 800,
  max: 2600,
  depart: 1006,
  /** Minimums légaux, apprentis 1re année, brut mensuel, 35 h. */
  minimums: [
    { libelle: '20 ans', montant: 816 },
    { libelle: '21 à 25 ans', montant: 1006 },
    { libelle: '26 ans et plus', montant: 1897 },
  ],
  /** Date de ces minimums, affichée sous le résultat. */
  dateMinimums: '12/2026',
};

/* ---------------------------------------------------------------------------
 * 8. Contenus de l'accueil
 * ------------------------------------------------------------------------- */
export const accompagnes = 'Plus de 50 étudiants accompagnés';

/** Entreprises du bandeau (noms en texte). */
export const entreprises = [
  'Société Générale',
  'BNP Paribas',
  'Groupe BPCE',
  'Banque Populaire',
  'MBDA',
  'Fives',
  'Inetum',
  'Ecosystem',
  'Lagardère Travel Retail',
];

/**
 * Témoignages. Liste vide = section masquée.
 *
 * type :
 *  - 'texte'   : citation seule.
 *  - 'capture' : image d'un message (fichier dans public/temoignages/),
 *                avec `texte` = le message recopié, lu par les lecteurs d'écran.
 *  - 'video'   : vidéo (fichier dans public/temoignages/), avec une image
 *                d'attente et des sous-titres (.vtt). Lecture au clic seulement.
 *
 * Champs facultatifs (un champ vide n'apparaît pas) : poste, entreprise,
 * contrat ('alternance' ou 'stage'), contrepartie (ex. 'Séance offerte en échange de ce témoignage').
 * Exemples complets dans GUIDE-REGLAGES.md.
 */
export type Temoignage = {
  type: 'texte' | 'capture' | 'video';
  prenom: string;
  texte: string;
  poste?: string;
  entreprise?: string;
  contrat?: 'alternance' | 'stage' | '';
  contrepartie?: string;
  /** capture : chemin de l'image, ex. '/temoignages/lucas.webp' */
  image?: string;
  /** video : chemin de la vidéo (mp4), de l'image d'attente et des sous-titres */
  video?: string;
  affiche?: string;
  sousTitres?: string;
  /** video : 'vertical' ou 'horizontal' */
  format?: 'vertical' | 'horizontal';
};

export const temoignages: Temoignage[] = [
  {
    type: 'texte',
    prenom: 'Félicitas',
    texte:
      'Nos échanges m’ont beaucoup aidé à justifier mon choix de Master et à mettre en avant mes compétences. J’ai trouvé l’alternance au poste que je voulais\u00a0!!',
  },
  {
    type: 'texte',
    prenom: 'Kadiatou',
    texte: 'J’ai découvert de nouvelles techniques pour mieux me vendre. La simulation d’entretien m’a beaucoup aidé.',
  },
  { type: 'texte', prenom: 'Aida', texte: 'Des astuces que je n’avais jamais entendues ailleurs.' },
  {
    type: 'texte',
    prenom: 'Lucas',
    texte: 'J’ai pu entamer ma carrière en banque comme je l’espérais. Tu as été top et vraiment investi.',
  },
  {
    type: 'texte',
    prenom: 'Cédric',
    texte: 'Mon entreprise m’a envoyé les documents pour signer. Merci pour tes conseils. Je te suis vraiment reconnaissant pour tout.',
  },
];

/**
 * Avant/après de CV : désactivé tant que tu n'as pas les images.
 * Ajoute les deux images dans public/avant-apres/, remplis les champs,
 * puis mets `active: true`. La section s'affiche après « On place tes forces ».
 */
export const avantApres = {
  active: false,
  titre: '',
  /** ex. '/avant-apres/avant.webp' */
  avant: '',
  /** ex. '/avant-apres/apres.webp' */
  apres: '',
  /** Description des images pour les lecteurs d'écran (obligatoire). */
  descriptionAvant: '',
  descriptionApres: '',
  legende: '',
};

/** Questions fréquentes. Liste vide = section masquée. */
export const questions = [
  {
    question: 'L’accompagnement fonctionne-t-il hors de la tech ?',
    reponse:
      'Oui. Pour préparer tes entretiens, je me mets à la place du recruteur, à partir de ta fiche de poste. Je peux aussi te poser des questions techniques pour t’entraîner à y répondre. Je ne remplace pas un expert de ton métier : sur le fond, c’est toi qui connais le sujet.',
  },
  {
    question: 'Le contrat est-il garanti ?',
    reponse: 'Non, personne ne peut le garantir. Je m’engage sur la méthode et sur le suivi.',
  },
  {
    question: 'Quand est-ce que je reçois mes documents ?',
    reponse: 'Sous 5 jours ouvrés avec Essentiel, sous 2 jours ouvrés avec Suivi.',
  },
  {
    question: 'Puis-je annuler ou reporter une séance ?',
    reponse:
      'Oui, gratuitement jusqu’à 24 h avant. Passé ce délai, ou si tu ne viens pas, la séance est décomptée. En cas d’imprévu sérieux, écris-moi et on trouve une solution. Si c’est moi qui annule, tu choisis entre un report et un remboursement de la séance.',
  },
  {
    question: 'Et si je change d’avis après avoir payé ?',
    reponse:
      'Tu as 14 jours pour te rétracter. Si nous avons commencé à ta demande pendant ce délai, la partie déjà réalisée reste due. Les détails sont dans les CGV.',
  },
];

/* ---------------------------------------------------------------------------
 * 9. Adresse du site
 * ------------------------------------------------------------------------- */
/** L'adresse publique du site. À changer quand tu auras un nom de domaine. */
export const SITE_URL = 'https://nahum-apc.netlify.app';
