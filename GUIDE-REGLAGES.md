# Guide des réglages

Ce guide explique, étape par étape, comment régler le site et les services autour : Stripe, Cal.com, l'email de rétractation et l'e-book.

Chaque réglage a été vérifié dans la documentation officielle, le 23 décembre 2026. Les sources sont listées à la fin. Quand un réglage n'existe pas tel quel, c'est écrit, avec une autre solution.

## Sommaire

1. [Le fichier de réglages](#1-le-fichier-de-réglages)
2. [Ouvrir les ventes](#2-ouvrir-les-ventes)
3. [Stripe](#3-stripe)
4. [Cal.com](#4-calcom)
5. [Email de confirmation après une commande](#5-email-de-confirmation-après-une-commande)
6. [Rétractation en ligne (envoi d'email)](#6-rétractation-en-ligne-envoi-demail)
7. [Page de téléchargement de l'e-book](#7-page-de-téléchargement-de-le-book)
8. [Ajouter un témoignage](#8-ajouter-un-témoignage)
9. [Section avant/après de CV](#9-section-avantaprès-de-cv)
10. [Ce qui change tout seul avec les dates](#10-ce-qui-change-tout-seul-avec-les-dates)
11. [Sources](#11-sources)

---

## 1. Le fichier de réglages

Tout ce qui change souvent est dans un seul fichier : `src/config/reglages.ts`.

| Partie | Contenu |
| --- | --- |
| `ventesOuvertes` | `false` : aucun bouton ne mène au paiement, les boutons deviennent « M'écrire ». `true` : les boutons mènent à Stripe. |
| `contact` | L'adresse email affichée sur le site. |
| `identite` | Nom, statut, SIRET, adresse, téléphone, TVA, médiateur, date des CGV, encadré des garanties. |
| `hebergeur` | Les informations sur Netlify (mentions légales). |
| `dates` | Fin du prix de lancement de l'e-book et fin de l'offre. |
| `liensStripe` | Les 7 liens de paiement. |
| `suivi`, `essentiel`, `prestations`, `ebook` | Prix, contenus, textes des boutons. |
| `simulateur`, `accompagnes`, `entreprises` | Minimums de salaire, « Plus de 50 », noms des entreprises. |
| `temoignages`, `avantApres`, `questions` | Témoignages, avant/après de CV, questions fréquentes. |

### Modifier le fichier depuis GitHub

1. Ouvre le fichier sur GitHub, puis clique sur le crayon (« Edit this file »).
2. Modifie seulement ce qui est entre apostrophes `'…'`. Garde les apostrophes et les virgules en fin de ligne.
3. Pour une apostrophe dans un texte, utilise l'apostrophe typographique `’` (celle des textes existants), pas `'`.
4. Clique sur « Commit changes ». Netlify reconstruit le site en une à deux minutes.
5. Si une valeur est mal écrite, la construction échoue : Netlify affiche alors un message en français qui dit quoi corriger, et le site en ligne ne change pas.

Les champs vides `''` restent signalés sur les pages légales par un texte surligné entre crochets, par exemple `[ADRESSE DE DOMICILIATION]`.

---

## 2. Ouvrir les ventes

Tant que `ventesOuvertes` vaut `false`, aucun lien de paiement n'est publié. La construction échoue si un lien `buy.stripe.com` ou `book.stripe.com` apparaît sur une page.

Avant de passer `ventesOuvertes` à `true` :

1. Remplis tous les champs de `identite` et `hebergeur.telephone`.
2. Colle l'encadré de l'article D. 211-3 du Code de la consommation dans `identite.encadreGaranties`, une ligne par élément de la liste.
3. Colle les 7 liens Stripe (partie 3). Un lien de lancement n'est plus exigé une fois sa date passée.
4. Fais les réglages Stripe et Cal.com ci-dessous.
5. Règle l'envoi d'email de la rétractation (partie 6).

Si un élément manque, la construction s'arrête avec la liste de ce qu'il faut compléter, par exemple :

```
 Compilation arrêtée : les ventes ne peuvent pas être ouvertes.
 • Champ légal manquant : médiateur de la consommation (identite.mediateur).
 • Lien de commande vide : stripeEntretien.
```

---

## 3. Stripe

Tu crées et tu règles toi-même les liens de paiement (Payment Links) dans le tableau de bord Stripe. Le site n'utilise ni l'API ni de clé Stripe.

### 3.1 Une seule fois, pour tout le compte

1. Ouvre **Settings → Public details** (dashboard.stripe.com/settings/public).
2. Dans **Terms of service**, colle `https://nahum-apc.netlify.app/cgv`.
3. Dans **Privacy policy**, colle `https://nahum-apc.netlify.app/confidentialite`.
4. Pour les reçus : **Settings → Business → Customer emails**, puis active **Successful payments** sous **Payments**. Ces emails ne partent qu'en mode réel, pas en mode test.

### 3.2 Pour chaque lien

1. **Payment Links → New**, choisis le produit et le prix.
2. Dans **Options**, active la case qui exige l'acceptation des conditions (Terms of service). Elle n'apparaît que si l'adresse des CGV est renseignée (étape 3.1). Le client doit cocher une case avant de payer.
3. Dans **After the payment → Confirmation page**, choisis la redirection vers ton site et colle l'adresse du tableau ci-dessous.
4. Copie le lien créé et colle-le dans `src/config/reglages.ts`, dans le champ indiqué.

| Champ dans `reglages.ts` | Offre | Prix | Adresse de redirection à coller |
| --- | --- | --- | --- |
| `stripeSuiviLancement` | Suivi, jusqu'au 5 janvier 2027 | 117 € | Lien Cal.com de la visio de restitution |
| `stripeSuivi` | Suivi, à partir du 6 janvier 2027 | 197 € | Lien Cal.com de la visio de restitution |
| `stripeEssentiel` | Essentiel | 87 € | `https://nahum-apc.netlify.app/merci` |
| `stripeCv` | Refonte du CV | 35 € | `https://nahum-apc.netlify.app/merci` |
| `stripeEntretien` | Préparation aux entretiens | 40 € | Lien Cal.com de la préparation aux entretiens |
| `stripeEbookLancement` | E-book, jusqu'au 31 décembre 2026 | 14 € | `https://nahum-apc.netlify.app/` suivi de la valeur de `EBOOK_PAGE` (partie 7) |
| `stripeEbook` | E-book, à partir du 1er janvier 2027 | 24 € | Même adresse que la ligne précédente |

Si tu changes un jour d'adresse de site, mets à jour ces redirections.

### 3.3 Pour les prestations (Suivi, Essentiel, Refonte du CV, Préparation aux entretiens)

**Liste déroulante « Début de la prestation »**

1. Dans **Options**, clique sur **Add custom fields**.
2. Type : **Dropdown**. Libellé : `Début de la prestation`.
3. Options : `Dès maintenant` et `Après 14 jours`.
4. Coche l'option qui rend le champ obligatoire (« required »).
5. Ne choisis pas de valeur par défaut : la documentation n'en prévoit une que par l'API, donc rien n'est présélectionné.

La réponse est enregistrée avec le paiement, et visible dans le détail de la commande.

**Texte sur la rétractation, près du bouton**

Le texte à afficher, tiré de `textes-legaux.md` :

> Je demande que la prestation commence avant la fin du délai de rétractation de 14 jours. Si je me rétracte ensuite, je paierai la partie déjà réalisée. Je perdrai ce droit une fois la prestation entièrement exécutée.

Stripe prévoit un « texte personnalisé » au-dessus ou sous le bouton de paiement (1 200 caractères au plus). La documentation ne le décrit que pour l'API, pas dans l'éditeur des Payment Links.

- Si l'éditeur te propose un texte personnalisé près du bouton, colle le texte là.
- Sinon, colle-le à la fin de la **description du produit**, qui s'affiche sur la page de paiement. Vérifie le résultat avec l'aperçu.

**Suivi seulement : groupe WhatsApp, facultatif**

Ajoute un deuxième champ :

1. Type : **Dropdown**. Libellé : `Groupe WhatsApp (facultatif)`.
2. Une seule option : `J’accepte de rejoindre le groupe WhatsApp, où mon numéro sera visible des autres membres.` (89 caractères).
3. Ne le rends pas obligatoire.

Stripe accepte au plus 3 champs personnalisés par lien.

### 3.4 Pour l'e-book

Stripe n'a qu'une seule case à cocher, celle des CGV. Pour l'accord à la livraison immédiate, utilise un champ obligatoire :

1. **Add custom fields**, type **Dropdown**, rendu obligatoire (« required »).
2. Libellé : `Je demande l’accès immédiat à l’e-book`.
3. Une seule option : `Oui, et je reconnais perdre mon droit de rétractation dès cet accès.`

> **À valider par toi :** la phrase complète de `textes-legaux.md` fait 102 caractères. Stripe limite le libellé et chaque option à 100 caractères. Je l'ai donc coupée en deux, sans changer les mots. Si tu préfères, mets aussi la phrase entière dans la description du produit.

**Le 1er janvier 2027 :** désactive le lien à 14 €. Ouvre le lien, clique sur le menu **⋯**, puis sur **Deactivate**. Le site bascule déjà tout seul sur le lien à 24 € à minuit (heure de Paris). La désactivation bloque en plus les anciens liens partagés ailleurs. Stripe te propose alors un message pour les clients qui ouvriraient l'ancien lien.

### 3.5 Pour le Suivi

**Le 6 janvier 2027 :** désactive le lien à 117 €, de la même façon.

### 3.6 Tester

Active le **mode test** de Stripe et fais un achat de chaque offre avec la carte de test fournie par Stripe. Vérifie à chaque fois :

- la case des CGV ;
- les listes déroulantes ;
- la redirection ;
- les réponses enregistrées dans le détail du paiement.

Les liens créés en mode test sont différents des liens réels. Ne colle que les liens réels dans `reglages.ts`.

---

## 4. Cal.com

Crée deux événements (Cal.com les appelle « Links ») :

- **Visio de restitution**, 1 h, pour le Suivi ;
- **Préparation aux entretiens**, 1 h.

Si tu veux que les visios mensuelles du Suivi se réservent aussi en ligne, crée un troisième événement de la même façon.

### 4.1 Non listés sur ton profil public

Ces séances sont déjà payées, elles ne doivent donc pas apparaître sur ta page publique.

1. Ouvre **Links**.
2. Sur chaque événement, mets l'interrupteur **Hide from profile** en position désactivée. Attention, c'est contre-intuitif : activé, l'événement est visible ; désactivé, il est caché.
3. L'événement reste réservable par son adresse. C'est cette adresse que tu colles dans la redirection Stripe.

### 4.2 Fiche de poste obligatoire (préparation aux entretiens)

1. Ouvre l'événement, puis **Booking questions → Add a question**.
2. Type : texte long (Long Text). Libellé : `Ta fiche de poste (colle le texte ou le lien)`.
3. Coche **Required**.

La documentation de Cal.com ne décrit pas d'envoi de fichier dans le formulaire de réservation. D'où le texte ou le lien à coller.

### 4.3 Annulation gratuite jusqu'à 24 h avant

Cal.com permet d'interdire complètement l'annulation et le report (**Disable Cancelling** et **Disable Rescheduling**). Ces options s'appliquent aussi à toi. En revanche, la documentation ne prévoit pas de bloquer l'annulation seulement dans les 24 h qui précèdent la séance. Le seul réglage proche concerne les séances payées dans Cal.com, ce qui n'est pas ton cas.

Ce que je te propose :

1. Laisse l'annulation et le report activés.
2. Écris la règle dans la description de chaque événement : « Report ou annulation gratuits jusqu’à 24 h avant la séance. Passé ce délai, ou en cas d’absence, la séance est décomptée, sauf empêchement sérieux justifié. » C'est la règle de l'article 6 des CGV.
3. Si quelqu'un annule moins de 24 h avant, la séance est décomptée, comme le prévoient les CGV.

En option, dans **Limits & buffers → Minimum notice**, tu peux imposer un délai minimum avant une réservation (par exemple 24 h). Ce réglage porte sur la réservation, pas sur l'annulation.

### 4.4 Google Meet

1. Installe l'application **Google Meet** depuis l'App Store de Cal.com. Ton agenda Google doit être connecté.
2. Dans chaque événement, choisis **Location → Google Meet**, puis **Save**.

---

## 5. Email de confirmation après une commande

Au lancement, tu envoies l'email à la main après chaque commande, avec deux pièces jointes :

- les CGV en PDF ;
- le formulaire de rétractation en PDF.

Je te fournis les deux PDF. Ils sont tirés des pages du site : refais-les après chaque modification des CGV, en particulier une fois les crochets remplis.

Pour les refaire :

1. Ouvre `https://nahum-apc.netlify.app/cgv` dans ton navigateur.
2. Choisis **Imprimer**, puis **Enregistrer en PDF**. L'en-tête et le pied de page du site sont retirés automatiquement.
3. Pour le formulaire seul, imprime uniquement la dernière page : le formulaire est à la fin des CGV.

Quand l'e-book est offert (jusqu'au 5 janvier 2027), joins aussi le lien de téléchargement.

### Modèle (tiré de `textes-legaux.md`)

> Bonjour [Prénom],
>
> Ta commande est confirmée : [offre], [prix] €, le [date].
>
> [Si la case est cochée : Tu as demandé à commencer avant la fin du délai de 14 jours.]
>
> [E-book acheté : Tu as demandé l’accès immédiat et reconnu perdre ton droit de rétractation.]
>
> Les conditions générales de vente et le formulaire de rétractation sont joints à cet email.
>
> Nahum

Avec les réglages Stripe de la partie 3 :

- « la case est cochée » correspond à la réponse `Dès maintenant` dans la liste « Début de la prestation » ;
- pour l'e-book, la réponse obligatoire est toujours présente.

### Automatisation, pour plus tard

Stripe envoie un événement `checkout.session.completed` à chaque paiement, avec les réponses aux champs personnalisés. Deux possibilités :

1. **Sans code :** un service partenaire de Stripe, comme Zapier, que Stripe cite dans sa documentation. Il envoie l'email avec les pièces jointes. L'abonnement est à vérifier chez le service.
2. **Avec une fonction Netlify,** comme pour la rétractation. Elle reçoit l'événement de Stripe et envoie l'email par Resend. Il faudrait alors une clé Stripe et un secret de signature, rangés dans les variables d'environnement de Netlify, jamais dans le code.

---

## 6. Rétractation en ligne (envoi d'email)

La page `/retractation` envoie la demande à une fonction Netlify. Cette fonction envoie tout de suite au client un accusé de réception avec la date et l'heure (heure de Paris), et une copie cachée à ton adresse.

La page n'affiche « Demande envoyée » que si le service d'envoi a confirmé l'envoi. En cas d'échec, la page le dit, et donne ton adresse email pour écrire directement.

### Service proposé : Resend

| Formule | Prix | Volume |
| --- | --- | --- |
| Gratuite | 0 € | 3 000 emails par mois, 100 par jour |
| Pro | 20 $ par mois | 50 000 emails par mois |

La formule gratuite suffit largement pour des demandes de rétractation.

**Condition : un nom de domaine à toi.** Sans domaine vérifié, Resend n'envoie des emails qu'à ta propre adresse, donc pas aux clients. L'adresse `nahum-apc.netlify.app` ne convient pas, car tu ne gères pas ses réglages DNS.

Il te faut donc un nom de domaine, par exemple `nahum-apc.fr`. Le coût annuel est à vérifier chez le registraire. Ce domaine pourra aussi servir d'adresse au site.

### Étapes

1. Crée un compte Resend, ajoute ton domaine, puis ajoute chez ton registraire les enregistrements DNS que Resend t'indique. Attends que le domaine soit vérifié.
2. Crée une clé d'API dans Resend.
3. Dans Netlify, ouvre **Project configuration → Environment variables → Add a variable** et crée :

   | Nom | Valeur |
   | --- | --- |
   | `RESEND_API_KEY` | la clé Resend (garde-la secrète) |
   | `EMAIL_EXPEDITEUR` | par exemple `Nahum.Apc <contact@ton-domaine.fr>`, avec une adresse du domaine vérifié |
   | `EMAIL_COPIE` | facultatif : l'adresse qui reçoit la copie. Par défaut, celle de `contact.email` |

   Si Netlify te propose de choisir des « scopes », la portée doit inclure **Functions**.
4. Relance un déploiement (**Deploys → Trigger deploy**). Les variables ne servent qu'aux déploiements suivants.
5. Teste : envoie une demande depuis `/retractation` avec ta propre adresse. Tu dois recevoir l'accusé de réception et la copie.

N'écris jamais la clé dans le code ni dans `netlify.toml`. Le dépôt est public, et les variables écrites dans `netlify.toml` ne sont de toute façon pas lues par les fonctions.

---

## 7. Page de téléchargement de l'e-book

La page de téléchargement a une adresse impossible à deviner. Elle n'apparaît nulle part sur le site, ni dans Google, ni dans le plan du site.

Comme le dépôt est public, l'adresse et le PDF ne sont pas dans le code. Ils se règlent dans Netlify :

| Variable | Valeur |
| --- | --- |
| `EBOOK_PAGE` | La fin de l'adresse : au moins 24 lettres, chiffres, tirets ou soulignés, au hasard. Par exemple 32 caractères tirés d'un générateur de mots de passe, sans symboles. |
| `EBOOK_PDF_URL` | Le lien de téléchargement du PDF, hébergé hors du dépôt. |

La page est alors `https://nahum-apc.netlify.app/` suivi de la valeur de `EBOOK_PAGE`. C'est cette adresse que tu colles dans la redirection des deux liens Stripe de l'e-book.

Pour héberger le PDF, choisis un service de stockage qui donne un lien de téléchargement direct, par exemple un partage « toute personne disposant du lien ». Ne mets jamais le PDF dans le dépôt GitHub.

Toute personne qui a le lien peut le transmettre : c'est la limite d'un lien de téléchargement, quel que soit le service.

Après avoir créé ou modifié ces variables, relance un déploiement.

---

## 8. Ajouter un témoignage

Les témoignages sont dans `temoignages`, dans `src/config/reglages.ts`. Ajoute un bloc `{ … },` dans la liste, à l'endroit où il doit apparaître.

Champs facultatifs, pour tous les types :

| Champ | Exemple | Ce qui s'affiche |
| --- | --- | --- |
| `poste` | `'Chargé de clientèle'` | sous le prénom |
| `entreprise` | `'Nom de l’entreprise'` | après le poste |
| `contrat` | `'alternance'` ou `'stage'` | « En alternance » ou « En stage » |
| `contrepartie` | `'Séance offerte en échange de ce témoignage'` | en petit, sous le reste |

Ne remplis ces champs qu'avec des informations réelles, données par la personne.

### Texte

```ts
{
  type: 'texte',
  prenom: 'Prénom',
  texte: 'Le message, au mot près.',
},
```

### Capture d'écran d'un message

1. Mets l'image dans `public/temoignages/`, de préférence en WebP, par exemple `public/temoignages/prenom.webp`.
2. Ajoute le bloc. Le `texte` reprend le message de la capture : il est lu par les lecteurs d'écran. Un clic sur la capture l'agrandit.

```ts
{
  type: 'capture',
  prenom: 'Prénom',
  texte: 'Le texte exact du message visible sur la capture.',
  image: '/temoignages/prenom.webp',
},
```

### Vidéo

Il faut trois fichiers, à mettre dans `public/temoignages/` :

- la vidéo en MP4 ;
- une image d'attente en WebP ;
- les sous-titres en WebVTT (`.vtt`).

La vidéo ne se charge et ne se lance qu'au clic. Le défilement s'arrête pendant la lecture.

```ts
{
  type: 'video',
  prenom: 'Prénom',
  texte: 'Ce que dit la personne, en une ou deux phrases.',
  video: '/temoignages/prenom.mp4',
  affiche: '/temoignages/prenom.webp',
  sousTitres: '/temoignages/prenom.vtt',
  format: 'vertical', // ou 'horizontal'
},
```

Exemple de fichier de sous-titres `prenom.vtt` :

```
WEBVTT

00:00:00.000 --> 00:00:03.500
Première phrase dite dans la vidéo.

00:00:03.500 --> 00:00:07.000
Deuxième phrase.
```

Garde les vidéos courtes et légères (quelques Mo), car le fichier est hébergé sur le site.

---

## 9. Section avant/après de CV

La section est prête mais désactivée. Rien ne s'affiche tant qu'elle n'est pas complète.

1. Mets les deux images dans `public/avant-apres/`, par exemple `avant.webp` et `apres.webp`. Masque d'abord les informations personnelles.
2. Dans `avantApres`, remplis :
   - `avant` et `apres` : les chemins des images, par exemple `'/avant-apres/avant.webp'` ;
   - `descriptionAvant` et `descriptionApres` : une phrase qui décrit chaque image, lue par les lecteurs d'écran ;
   - `titre` et `legende` : facultatifs.
3. Mets `active: true`.

La section apparaît après « On place tes forces ».

---

## 10. Ce qui change tout seul avec les dates

Le navigateur du visiteur calcule tout à l'heure de Paris, à chaque visite. Tu n'as rien à reconstruire.

| Période | Suivi | E-book | Offre « e-book offert » |
| --- | --- | --- | --- |
| Jusqu'au 31 décembre 2026 inclus | 117 €, « 197 € à partir du 6 janvier » | 14 €, « 24 € à partir du 1er janvier » | affichée |
| Du 1er au 5 janvier 2027 inclus | 117 €, avec l'annonce | 24 € | affichée |
| À partir du 6 janvier 2027 | 197 €, sans mention de lancement | 24 € | masquée partout |
| Sans JavaScript | 197 € | 24 € | masquée |

Les boutons du Suivi et de l'e-book changent de lien Stripe au même moment que le prix affiché. Le simulateur utilise le prix du Suivi du jour.

Ce qui reste à faire à la main :

- les deux désactivations dans Stripe (1er et 6 janvier 2027) ;
- un jour, retirer les champs de lancement devenus inutiles.

Pour changer les dates, modifie `dates.finLancementEbook` et `dates.finOffre` dans `reglages.ts`. Ces champs indiquent le dernier jour inclus.

---

## 11. Sources

Documentation officielle, consultée le 23 décembre 2026 :

- **Stripe**
  - Personnaliser un Payment Link (CGV, champs personnalisés, désactivation) : https://docs.stripe.com/payment-links/customize
  - Après le paiement (redirection) : https://docs.stripe.com/payment-links/post-payment
  - Désactiver un lien : https://docs.stripe.com/payment-links/share
  - Limites des champs et des textes personnalisés : https://docs.stripe.com/api/payment-link/create
  - Texte près du bouton, case des CGV : https://docs.stripe.com/payments/checkout/custom-fields et https://docs.stripe.com/payments/checkout/customization/policies
  - Reçus : https://docs.stripe.com/receipts
- **Cal.com**
  - Événement caché : https://cal.com/help/event-types/create-secret
  - Questions de réservation : https://cal.com/help/event-types/booking-questions
  - Désactiver annulation et report : https://cal.com/help/event-types/disable-canceling-rescheduling
  - Délai minimum : https://cal.com/help/event-types/min-notice
  - Lieu du rendez-vous (Google Meet) : https://cal.com/help/event-types/how-to-add-location
- **Resend**
  - Tarifs : https://resend.com/pricing
  - Domaine obligatoire pour écrire à d'autres adresses : https://resend.com/docs/knowledge-base/403-error-resend-dev-domain
  - Envoi d'email (copie cachée) : https://resend.com/docs/api-reference/emails/send-email
- **Netlify**
  - Variables d'environnement : https://docs.netlify.com/build/environment-variables/get-started/
  - Variables et fonctions : https://docs.netlify.com/build/functions/environment-variables/
