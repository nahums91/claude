# Nahum.Apc — site de coaching alternance

Site statique construit avec [Astro](https://astro.build), hébergé sur Netlify. Il n'a ni base de données, ni traceur, ni bandeau cookies.

Les réglages (prix, liens, textes, dates, témoignages) sont expliqués dans **[GUIDE-REGLAGES.md](GUIDE-REGLAGES.md)**.

## Lancer le site sur ton ordinateur

Il te faut [Node.js](https://nodejs.org) version 22 ou plus (version « LTS »).

```bash
npm install      # une seule fois
npm run dev      # ouvre http://localhost:4321
npm run build    # fabrique le site final dans dist/
npm run check    # vérifie le code
```

## Ce qu'il faut savoir

- **Un seul fichier de réglages :** `src/config/reglages.ts`.
- **Ventes fermées par défaut** (`ventesOuvertes = false`) : les boutons ouvrent un email au lieu du paiement.
- **Construction bloquée :** si les ventes sont ouvertes alors qu'un champ légal ou un lien manque, la construction échoue avec la liste à compléter.
- **Prix automatiques :** les prix de lancement et l'offre e-book changent seuls à minuit, heure de Paris, dans le navigateur du visiteur.
- **Aucune clé dans le code :** les clés et adresses secrètes sont des variables d'environnement Netlify.

  | Variable | Rôle |
  | --- | --- |
  | `RESEND_API_KEY` | Envoi des accusés de réception de rétractation |
  | `EMAIL_EXPEDITEUR` | Adresse d'envoi de ces accusés |
  | `EMAIL_COPIE` | Facultatif : adresse qui reçoit la copie |
  | `EBOOK_PAGE` | Adresse secrète de la page de téléchargement de l'e-book |
  | `EBOOK_PDF_URL` | Lien du PDF de l'e-book, hébergé hors du dépôt |

## Organisation

```
src/config/reglages.ts        tous les réglages
src/lib/                      calculs : boutons de commande, dates, simulateur
src/integrations/             vérifications à la construction (ventes, liens)
src/components/accueil/       les sections de l'accueil, dans l'ordre de la page
src/pages/                    accueil, CGV, mentions légales, confidentialité,
                              rétractation, merci, téléchargement de l'e-book, 404
netlify/functions/            fonction d'envoi de la rétractation
netlify.toml                  redirections, en-têtes, pages non indexées
```

Les anciennes pages `/alternance`, `/orientation`, `/demande` et `/demande-envoyee` redirigent vers `/#formules`. L'ancienne page `/commande` redirige vers `/merci`.
