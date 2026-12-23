/**
 * Fonction Netlify : demande de rétractation.
 *
 * Reçoit nom, email et offre (ou numéro de commande), puis envoie UN email
 * au client (accusé de réception, avec le contenu, la date et l'heure) avec
 * Nahum en copie cachée. La réponse « envoyé » n'est donnée que si le service
 * d'emails a accepté l'envoi : sinon, une erreur est renvoyée.
 *
 * Variables d'environnement à régler dans Netlify (jamais dans le code) :
 *  - RESEND_API_KEY      : clé du service d'envoi Resend
 *  - EMAIL_EXPEDITEUR    : adresse d'envoi vérifiée, ex. "Nahum.Apc <contact@ton-domaine.fr>"
 *  - EMAIL_COPIE         : (facultatif) adresse qui reçoit la copie ; par défaut l'email de contact
 */
import type { Config } from '@netlify/functions';
import { contact } from '../../src/config/reglages.ts';

export const config: Config = { path: '/api/retractation' };

type Demande = { nom: string; email: string; offre: string };

const EMAIL_VALIDE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function nettoyer(v: unknown, max = 300): string {
  return String(v ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, max);
}

function echapper(t: string) {
  return t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function horodatageParis(d = new Date()) {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    dateStyle: 'full',
    timeStyle: 'medium',
  }).format(d);
}

export function contenuEmail(dm: Demande, quand: string) {
  const lignes = [
    `Bonjour ${dm.nom},`,
    '',
    'Ta demande de rétractation a bien été reçue. Voici son contenu :',
    '',
    `Nom : ${dm.nom}`,
    `Email : ${dm.email}`,
    `Offre ou numéro de commande : ${dm.offre}`,
    `Date et heure de la demande : ${quand} (heure de Paris)`,
    '',
    'Nahum.Apc',
    contact.email,
  ];
  const texte = lignes.join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0B1426">${lignes
    .map((l) => (l ? `<p style="margin:0 0 4px">${echapper(l)}</p>` : '<br>'))
    .join('')}</div>`;
  return { texte, html };
}

/** Envoi par Resend. Retourne true seulement si l'email a été accepté. */
export async function envoyer(dm: Demande, quand: string, env = process.env, f: typeof fetch = fetch): Promise<boolean> {
  const cle = env.RESEND_API_KEY;
  const expediteur = env.EMAIL_EXPEDITEUR;
  if (!cle || !expediteur) return false;
  const { texte, html } = contenuEmail(dm, quand);
  try {
    const r = await f('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${cle}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: expediteur,
        to: [dm.email],
        bcc: [env.EMAIL_COPIE || contact.email],
        reply_to: contact.email,
        subject: 'Accusé de réception de ta demande de rétractation',
        text: texte,
        html,
      }),
    });
    if (!r.ok) return false;
    const j = (await r.json().catch(() => ({}))) as { id?: string };
    return Boolean(j.id);
  } catch {
    return false;
  }
}

function pageHtml(titre: string, message: string, statut: number) {
  const corps = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${echapper(titre)}</title></head><body style="font-family:system-ui,sans-serif;max-width:640px;margin:48px auto;padding:0 24px;color:#0B1426;line-height:1.6"><h1>${echapper(titre)}</h1><p>${message}</p><p><a href="/">Retour à l’accueil</a></p></body></html>`;
  return new Response(corps, { status: statut, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

export default async (req: Request) => {
  if (req.method !== 'POST') return new Response('Méthode non autorisée', { status: 405 });

  const type = req.headers.get('content-type') || '';
  const enJson = type.includes('application/json');
  let brut: Record<string, unknown> = {};
  try {
    brut = enJson ? await req.json() : Object.fromEntries((await req.formData()).entries());
  } catch {
    brut = {};
  }
  const repondre = (ok: boolean, statut: number, erreur?: string, quand?: string) =>
    enJson
      ? Response.json({ ok, erreur, quand }, { status: statut })
      : ok
        ? pageHtml(
            'Demande de rétractation envoyée',
            `Ta demande a été transmise le ${echapper(quand || '')} (heure de Paris). Un accusé de réception vient de t’être envoyé par email.`,
            200,
          )
        : pageHtml(
            'La demande n’a pas pu être envoyée',
            `${echapper(erreur || '')} Écris directement à <a href="mailto:${contact.email}">${contact.email}</a>.`,
            statut,
          );

  // Champ piège invisible : rempli seulement par les robots.
  if (nettoyer(brut.site)) return repondre(false, 400, 'Demande refusée.');

  const dm: Demande = { nom: nettoyer(brut.nom, 120), email: nettoyer(brut.email, 200), offre: nettoyer(brut.offre, 300) };
  if (!dm.nom || !dm.offre || !EMAIL_VALIDE.test(dm.email))
    return repondre(false, 400, 'Merci de renseigner ton nom, un email valide et l’offre ou le numéro de commande.');

  const quand = horodatageParis();
  const ok = await envoyer(dm, quand);
  if (!ok) return repondre(false, 502, 'L’envoi a échoué : ta demande n’a pas été transmise.');
  return repondre(true, 200, undefined, quand);
};
