/**
 * Sécurité des ventes, vérifiée à chaque compilation (`npm run build`).
 *
 * Si `ventesOuvertes` vaut true dans src/config/reglages.ts :
 *  - au début : la compilation s'arrête s'il manque un champ légal ou un lien
 *    de commande ;
 *  - à la fin : elle s'arrête si une page légale contient encore un texte
 *    entre crochets.
 * Si `ventesOuvertes` vaut false : elle s'arrête si un lien de paiement
 * Stripe apparaît quand même dans le site compilé.
 */
import type { AstroIntegration } from 'astro';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { ventesOuvertes } from '../config/reglages';
import { problemesVentes } from '../lib/commandes';

const PAGES_LEGALES = ['cgv.html', 'mentions-legales.html', 'retractation.html'];

function arreter(lignes: string[]): never {
  const message = [
    '',
    '──────────────────────────────────────────────────────────────',
    ' Compilation arrêtée : les ventes ne peuvent pas être ouvertes.',
    '──────────────────────────────────────────────────────────────',
    ...lignes.map((l) => ` • ${l}`),
    '',
    ' Complète ces champs dans src/config/reglages.ts, ou remets',
    ' ventesOuvertes à false.',
    '',
  ].join('\n');
  throw new Error(message);
}

async function fichiersHtml(dossier: string): Promise<string[]> {
  const entrees = await readdir(dossier, { withFileTypes: true, recursive: true });
  return entrees.filter((e) => e.isFile() && e.name.endsWith('.html')).map((e) => join(e.parentPath, e.name));
}

export default function verificationVentes(): AstroIntegration {
  return {
    name: 'verification-ventes',
    hooks: {
      'astro:config:setup': () => {
        const p = problemesVentes();
        if (p.length) arreter(p);
      },
      'astro:build:done': async ({ dir }) => {
        const racine = fileURLToPath(dir);
        if (ventesOuvertes) {
          const p: string[] = [];
          for (const nom of PAGES_LEGALES) {
            const html = await readFile(join(racine, nom), 'utf-8').catch(() => '');
            const texte = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
            for (const m of texte.matchAll(/\[[^\]\n]{2,}\]/g)) p.push(`Page /${nom.replace('.html', '')} : « ${m[0]} » à compléter.`);
          }
          if (p.length) arreter(p);
        } else {
          for (const f of await fichiersHtml(racine)) {
            // buy. pour un paiement, book. pour une réservation, donate. pour un don.
            if (/(buy|book|donate)\.stripe\.com/.test(await readFile(f, 'utf-8')))
              throw new Error(`Ventes fermées, mais un lien de paiement Stripe apparaît dans ${f}.`);
          }
        }
      },
    },
  };
}
