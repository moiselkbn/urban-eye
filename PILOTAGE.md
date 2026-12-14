# Journal de pilotage - Urban Eye

Une entrée par séance. Quelques lignes par rubrique : des faits, pas des phrases toutes faites.

## Dimanche 13 décembre 2026 - Mise en place du projet

### Ce que mon application fait de plus qu'au début de la séance

- Le projet Expo existe (SDK 58), à partir du kit de la séance 19 : grille, fiche, écran Nouvelle capture (photo et position).
- Le code est sur GitHub. `.env` et `cle.txt` sont ignorés par Git.
- Pas encore de serveur : l'application ne peut pas charger de captures.
- Sur mon iPhone, Expo Go affiche « Impossible de charger les captures » et « Réessayer », comme attendu sans serveur.
- Erreur rencontrée avant : « Could not connect to development server ». Le serveur Expo s'était arrêté, il a été relancé. Safari sur l'iPhone atteignait ensuite le Mac, et au nouvel essai Expo Go a chargé l'application.

### Ce que j'ai demandé à l'assistant

- Lire les consignes du cours et en tirer les règles du projet (`CLAUDE.md`).
- Développer étape par étape.
- Créer le dépôt public et y envoyer le code.
- Faire ignorer `cle.txt` par Git.
- Expliquer l'erreur d'Expo Go.

### Ce que j'ai corrigé ou refusé, et pourquoi

- L'assistant avançait en gros bloc (tout le kit importé d'un coup). J'ai demandé des petites étapes.
- `PILOTAGE.md` manquait alors que la consigne le demande. Je l'ai fait remarquer.
- L'assistant avait pré-rempli « PHP et MySQL » comme backend. J'ai rappelé que les choix d'architecture me reviennent.

### Ce que je ne sais pas encore expliquer

- (à remplir par moi)

## Dimanche 13 décembre 2026 - Jalon 5 : mon backend

### Le backend que j'ai choisi, et pourquoi

- Choix : Supabase
- Pourquoi : je n'avais pas accès à mon espace techniques-graphiques.be, et c'est une occasion d'apprendre de nouvelles choses.
- Ce qui m'inquiète pour la suite (l'envoi des photos, au jalon 6) : (à écrire par moi)

### Ce que mon application fait de plus qu'au début de la séance

- Ma table `captures` existe dans Supabase, avec ma colonne `couleur` et la catégorie `drapeaux` acceptée.
- L'application lit cette table, les captures les plus anciennes d'abord. Vérifié sur mon iPhone : je vois les 4 captures.

### Ce que j'ai corrigé ou refusé, et pourquoi

- Mon `.env` reprenait les noms de variables proposés par Supabase : ils ont été renommés comme ceux du projet, sinon l'application ne les lisait pas.

## Dimanche 13 décembre 2026 - Ma fiche personnelle

### Ce que mon application fait de plus qu'au début de la séance

- La catégorie « Drapeaux » a son filtre et sa pastille violette. Vu sur mon iPhone.
- L'écran d'une capture affiche sa couleur.

### Ce que j'ai demandé à l'assistant

- Ajouter ma catégorie et mon champ `couleur`.
- Faire un commit à chaque étape qui a du sens.

### Ce que j'ai corrigé ou refusé, et pourquoi

- J'ai fait préciser ce que sont `drapeaux` et `couleur`. Pour moi, `couleur` est la couleur de la photo, à saisir à chaque nouvelle image.
- J'ai demandé pourquoi une seule couleur par capture. Après l'explication, j'ai choisi de garder une seule couleur.

## Dimanche 13 décembre 2026 - Mes captures et la remise

### Ce que mon application fait de plus qu'au début de la séance

- Ma base contient 9 captures. Les images des 5 nouvelles sont dans le bucket public `photos` de Supabase.
- Les deux liens du backend dans `REMISE.md` répondent.
- Il n'y a pas encore de capture `drapeaux`.

### Ce que j'ai demandé à l'assistant

- Convertir mes images et préparer leur ajout dans la base.
- Préparer `REMISE.md`.

### Ce que j'ai corrigé ou refusé, et pourquoi

- J'ai demandé si publier la clé Supabase était risqué. J'ai vérifié dans la base que la seule règle est la lecture (`SELECT`), puis j'ai ajouté moi-même la clé publiable dans `REMISE.md`.

## Dimanche 13 décembre 2026 - Ma première capture drapeaux

### Ce que mon application fait de plus qu'au début de la séance

- Ma base contient 10 captures, dont 1 `drapeaux` (« Image d'une télé »). Son image s'ouvre.
- La position GPS de ma photo a été retirée avant de l'envoyer.
- Il manque une deuxième capture `drapeaux`.

## Dimanche 13 décembre 2026 - Ma deuxième capture drapeaux

### Ce que mon application fait de plus qu'au début de la séance

- Ma base contient 11 captures, dont 2 `drapeaux`. Les images que j'ai ajoutées s'ouvrent toutes.

### Ce que j'ai corrigé ou refusé, et pourquoi

- L'image « Stickers antifasciste » ne s'affichait pas : elle manquait dans le bucket. Je l'ai ajoutée.

## Dimanche 13 décembre 2026 - La clé d'écriture

### Ce que mon application fait de plus qu'au début de la séance

- Ma base n'accepte un ajout de capture qu'avec ma clé d'écriture. La règle est en place, l'ajout n'a pas encore été testé.

### Ce que j'ai demandé à l'assistant

- Expliquer la clé d'écriture, puis la mettre en place.

## Lundi 14 décembre 2026 - Ma direction artistique (après l'heure de remise)

### Ce que mon application fait de plus qu'au début de la séance

- Mes couleurs exportées de Figma sont dans `theme.js`, mon logo remplace le titre, et les boutons sont des textes en Arial Rounded MT Bold avec un contour de 6 px. Vérifié dans la version web, pas encore sur mon iPhone.

### Ce que j'ai demandé à l'assistant

- Appliquer ma direction artistique à partir de ma palette et de mon logo.
- Donner aux pastilles des cartes et de la fiche le même duo de couleurs que les filtres.
- Ajouter le choix de la couleur de la photo au formulaire.
- Commencer la carte web à partir du kit du cours (NT 19, exercice 1 : la carte de Bruxelles ; exercice 2 : un repère par capture d'exemple ; exercice 3 : mes captures lues sur Supabase ; exercice 4 : ma direction artistique).
- Mettre la carte en ligne (exercice 5). J'ai choisi GitHub Pages à la place de l'espace du cours, que je n'ai pas.
- Mettre mon dessin en icône et en écran de démarrage (AMM 20, exercice 4). L'effet ne se verra qu'après un build.
- Inverser les deux couleurs de l'icône et mettre le fond en blanc.
- Inverser aussi les couleurs du logo dans l'application, puis sur la carte web.
- Préparer le build (AMM 21, exercice 1) : identifiants de la classe dans `app.json` et nouveau `eas.json`. Aucun build lancé.
- Créer `.easignore` pour que le build reçoive `.env` (exercice 2). Vérifié avec `eas build:inspect` : `.env` part, `cle.txt` et mes photos ne partent pas.
- Mettre Arial Rounded MT Bold sur tous les textes, pas seulement les boutons.
- Corriger : Arial Rounded seulement pour les catégories, Varela Round ailleurs, chargée avec `useFonts()` comme dans la séance AMM 20.
- Remplacer Varela Round par Inter (Google Font), chargée de la même façon. Vérifié sur mon iPhone dans Expo Go.
- Message du professeur : quota de builds iOS épuisé, il lance les builds depuis son Mac. Sa liste vérifiée sur une copie neuve depuis GitHub : `export` iOS sans erreur, `expo-doctor` 20/20, identifiants, `eas.json` et `.easignore` présents.
- Écrire l'envoi réel d'une capture (photo dans le stockage Supabase, ligne dans la table). Testé sur mon iPhone : la capture est arrivée dans la base, avec sa photo et sa position.

### Ce que j'ai corrigé ou refusé, et pourquoi

- L'assistant avait proposé ses couleurs et des contours noirs. Je n'en voulais pas : j'ai donné mes couleurs et demandé des boutons sans cadre.
- L'assistant avait mis le contour en duo sur tous les boutons. Je l'ai fait retirer : il est réservé aux catégories.
- J'avais demandé une catégorie Illustrations. Je l'ai fait retirer : je garde uniquement Graff.
