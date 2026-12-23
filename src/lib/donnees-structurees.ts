/**
 * Données structurées pour Google (JSON-LD). Volontairement sobres : aucun
 * avis, aucune note, aucun prix (les prix changent selon la date).
 */
import { SITE_URL, contact, identite } from '../config/reglages';

export function organisation() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: identite.nomCommercial,
    url: SITE_URL,
    email: contact.email,
    logo: new URL('/favicon.svg', SITE_URL).href,
    image: new URL('/og.png', SITE_URL).href,
    description:
      'Accompagnement à la recherche d’alternance : CV, lettre de motivation, profil LinkedIn et préparation aux entretiens.',
    areaServed: { '@type': 'Country', name: 'France' },
    founder: { '@type': 'Person', name: identite.nom },
  };
}
