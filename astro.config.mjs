// Configuration Astro.
// - site : l'adresse publique du site (sitemap, URL canoniques, image de partage).
//   Elle se règle dans src/config/reglages.ts (SITE_URL).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/config/reglages.ts';
import verificationVentes from './src/integrations/verification-ventes.ts';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file' },
  // Garde les espaces entre les textes et les liens (sinon des mots se collent).
  compressHTML: false,
  integrations: [
    verificationVentes(),
    sitemap({
      // Pages de confirmation et de rétractation : rien à faire dans Google.
      // La page de téléchargement de l'e-book (adresse secrète) est exclue aussi.
      filter: (page) => {
        const chemin = page.replace(/\/$/, '');
        if (/\/(merci|retractation|404)$/.test(chemin)) return false;
        const secret = process.env.EBOOK_PAGE;
        return !(secret && chemin.endsWith(`/${secret}`));
      },
    }),
  ],
});
