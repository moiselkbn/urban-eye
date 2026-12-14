# Urban Eye : règles du projet

Application mobile (Expo, React Native) pour photographier, classer et localiser des éléments graphiques en ville, avec son backend et une carte web.
Travail individuel de Moïse, pour les cours AMM et Nouvelle technologie de M. Lemal.

- Remise : dimanche 13 décembre 2026 à 23h59. Seule la branche `main` du dépôt GitHub `urban-eye` est corrigée.
- Référence en cas de doute : https://www.techniques-graphiques.be/lemal/26-27/ressources/urban-eye.php
- Ce qui ne se vérifie pas (dépôt, serveur, téléphone) ne compte pas.

## Lancer le projet

```bash
npm install
npx expo start          # --clear après tout changement de .env ou de app.json
npx serve carte         # la carte web, en local
```

## Les trois fichiers et leur rôle

| Fichier | Rôle |
|---|---|
| `src/theme.js` | Toute l'apparence : couleurs, catégories, polices, tailles, espacements |
| `src/api.js` | Le seul fichier qui parle au serveur : `lireCaptures`, `lireCapture`, `envoyerCapture` |
| `app/` et `src/components/` | Les écrans et composants. Ils affichent et lisent les deux fichiers ci-dessus |

Autres dossiers : `serveur/` (copie du backend PHP), `carte/` (carte web), `src/position.js` (position du téléphone).

## Backend

Supabase (choix de Moïse, 13/12/2026), voie « Supabase » des séances NT 16, 17 et 19. Là où ce fichier parle de `api.php`, de `serveur/` PHP ou de requêtes préparées, l'équivalent est la table Supabase, le dossier `supabase/` et les règles d'accès (RLS). La clé secrète (`service_role`) n'entre ni dans l'application ni dans le dépôt.

- Liste des captures : `https://dmgtlulagnmbfyvigouy.supabase.co/rest/v1/captures?select=*` (en-tête `apikey` : la clé publiable)
- Une capture : la même adresse avec `&id=eq.<id>`
- Ajouter une capture : `POST` sur la même adresse, avec l'en-tête `x-cle` (règle : `supabase/cle-ecriture.sql`)
- La photo d'une capture envoyée va dans le bucket `photos`, avec la même clé (règle : `supabase/envoi.sql`)
- Carte web : `https://moiselkbn.github.io/urban-eye/` (GitHub Pages, publiée à chaque push qui modifie `carte/` : `.github/workflows/carte.yml`)

## Contrat de données

Une capture : `id`, `titre`, `lieu`, `date` (JJ/MM/AAAA), `categorie`, `couleur`, `image` (adresse complète), `lat`, `lng`, `auteur`.

| Demande | Réponse |
|---|---|
| `GET api.php` | 200, `{ "data": [...] }`, au moins 8 captures |
| `GET api.php?id=3` | 200, `{ "data": {...} }` |
| `GET` avec un id inconnu | 404 en JSON |
| `POST api.php` avec la clé (en-tête `X-Cle`) | 201, la capture créée |
| Clé absente ou fausse | 401 |
| Titre manquant, catégorie ou couleur inconnue | 422 |
| Fichier qui n'est pas une image (JPEG, PNG, WebP) | 415 |
| Photo de plus de 8 Mo | 413 |

La photo voyage en base64 dans le JSON (l'hébergeur bloque les fichiers joints).
La position est facultative : un refus donne `lat` et `lng` à `null`.

## Fiche personnelle de Moïse

| Contrainte | Règle |
|---|---|
| Champ en plus : `couleur` | La couleur de la photo, choisie par la personne à chaque nouvelle capture, une seule par capture. `rouge`, `bleu`, `jaune`, `noir`, `autre`. En base, servi par l'API, affiché sur la fiche, saisi à l'envoi, refusé par le serveur hors liste |
| Tri de la liste | Plus anciennes d'abord (le kit trie à l'inverse, à corriger) |
| Cinquième catégorie : `drapeaux` | Couleur dans `theme.js`, filtre dans la grille, au moins 2 captures en base, acceptée par le serveur |

Catégories acceptées, et elles seules : `stickers`, `enseignes`, `graff`, `wtf`, `drapeaux`.
Valeurs sans accent, en minuscules. `capture.couleur` est le champ personnel, à ne pas confondre avec les couleurs de `theme.js`.

## Exigences de l'application

- Grille : image, titre et catégorie sur chaque carte. Filtres « Tout » puis un par catégorie. Message si un filtre est vide.
- Fiche `/capture/<id>` : photo, titre, lieu, date, catégorie, auteur, couleur. Id inconnu : « introuvable » et un retour.
- Chaque écran a un titre dans sa barre de navigation, aux couleurs de `theme.js` (la grille a son propre en-tête).
- Chargement visible. Serveur muet : message et bouton « Réessayer » qui relance vraiment.
- Nouvelle capture : explication avant chaque autorisation, aperçu de la photo, latitude et longitude affichées avant l'envoi. Un refus affiche un message, sans plantage.
- Envoi : un échec ne perd rien de la saisie, le bouton est désactivé pendant l'envoi, la capture apparaît ensuite dans la grille.
- Direction artistique : Stickers. Couleurs et polices à soi, une couleur par catégorie, icône, écran de démarrage et nom à soi.
- Carte web : un repère par capture lue sur le backend, avec vignette et catégorie, aux couleurs de l'application.

## Interdits

### Code
- Pas de `fetch` ni d'adresse de serveur hors de `src/api.js` (la carte web a sa propre adresse dans `carte/carte.js`).
- Pas de couleur écrite en dur hors de `src/theme.js` dans `app/` et `src/`.
- Pas de capture écrite en dur dans l'application.
- Pas de `npm install <paquet>` : toujours `npx expo install <paquet>`.
- Pas de `npm audit fix --force`, pas de changement de version du SDK.

### Sécurité
- Aucun mot de passe, identifiant ou clé dans le dépôt, ni dans son historique.
- `.env` et `serveur/api/identifiants.php` ne sont jamais commités.
- Aucune donnée reçue collée dans une requête SQL : requêtes préparées.
- Le serveur contrôle tout, même avec la bonne clé. Type réel du fichier vérifié, nom choisi par le serveur, dossier `photos/` sans exécution.
- Aucune erreur en ligne ne montre un message de la base ou un chemin de fichier.
- Texte reçu échappé avant d'entrer dans le HTML de la carte.
- La clé n'est remise qu'au professeur, par Teams, dans `cle.txt`, hors du dépôt.

### Serveur en ligne et builds
- Pas de tests de refus ni de rafales sur le serveur en ligne : l'hébergeur peut bloquer toute la classe. Les refus se testent en local.
- `curl` vers le serveur en ligne : toujours avec `-A UrbanEye-test`.
- Un seul build iPhone par personne, seulement quand tout marche dans Expo Go. Un build raté ne se relance pas sans prévenir le professeur.
- Dans `app.json`, ne pas modifier `slug`, `owner`, `projectId`, `bundleIdentifier`, `package` une fois réglés aux valeurs de la classe.

### Carte web
- L'attribution OpenStreetMap reste visible.

## Accessibilité

- Contraste d'au moins 4,5:1 pour le texte, encre de chaque pastille comprise.
- Jamais la couleur seule pour porter une information.
- Chaque bouton et chaque champ a un nom lisible (`accessibilityLabel` si besoin).

## Façon de travailler avec l'assistant

- Un commit à chaque étape qui a du sens, puis un push sur `main`, sans attendre qu'on le demande.
- Les choix d'architecture reviennent à Moïse, surtout quand le cours les demande : l'assistant présente les options, puis attend sa réponse et ses raisons.
- Le cours passe en priorité, sans exception : avant chaque étape, relire la séance ou le kit concerné et suivre sa méthode. Signaler tout écart et le faire valider.
- Développer étape par étape, jamais en gros bloc : une petite étape, une explication, un test par Moïse, puis son accord avant la suivante.
- Moïse doit pouvoir expliquer et modifier chaque ligne remise. Code simple, au niveau du cours, commenté en français. Partir des kits du cours.
- Après chaque étape : dire ce qui a changé, pourquoi, et comment le vérifier.
- `PILOTAGE.md` : une entrée datée par séance de travail, avec le but, ce qui a été essayé, ce qui a été corrigé ou refusé. Uniquement des faits réels. L'assistant n'invente ni entrée passée, ni compréhension, ni correction.
- Commits petits et réguliers, à leur vraie date. Jamais de date falsifiée ni d'historique réécrit.
- Ne rien annoncer comme fait sans l'avoir testé.
- Un bonus ne compte que s'il marche et est cité dans `REMISE.md`. Aucun bonus avant que tout le reste soit tenu.

## À remettre

- [ ] Dépôt GitHub `urban-eye` à jour sur `main`, qui s'installe et se construit sur une autre machine
- [ ] Backend en ligne en https, au moins 8 captures dont 2 `drapeaux`
- [ ] Carte web en ligne
- [ ] Build distribué par TestFlight ou test interne Google Play
- [ ] `REMISE.md`, `PILOTAGE.md`, `CLAUDE.md` à la racine
- [ ] `SECURITE.md`, chaque point coché avec sa preuve
- [ ] `cle.txt` (clé et adresse du dépôt) sur Teams
