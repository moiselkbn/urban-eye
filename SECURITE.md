# Liste de contrôle de sécurité - Urban Eye

Prénom : Moïse
Backend : Supabase
Adresse du serveur en ligne : https://dmgtlulagnmbfyvigouy.supabase.co

Un point est coché (`[x]`) seulement quand sa preuve est écrite à côté.

| # | Point | Coché | Preuve |
|---|---|---|---|
| 1 | Le mot de passe de la base n'est pas dans le dépôt, ni dans son historique | [x] | `git log --all -p \| grep -cE "postgres(ql)?://[a-z]+[^ ]*:[^ ]+@\|mot_de_passe = '[A-Za-z0-9]"` : `0` |
| 2 | La clé d'écriture n'est pas dans le dépôt | [x] | La clé est dans `.env` et `cle.txt` (tous deux dans `.gitignore`) et dans les règles de Supabase ; `supabase/cle-ecriture.sql` et `supabase/envoi.sql` ne contiennent que `MA-PHRASE`. Recherche de la clé dans tout l'historique : `0`. Aucune clé secrète `sb_secret_` ; `.env` ignoré (ligne 44) |
| 3 | Toute requête qui contient une donnée reçue est préparée | [x] | L'application n'écrit aucune requête SQL : elle passe par l'API de Supabase (`src/api.js`, ligne 44, `encodeURIComponent`). `?id=eq.abc` : `HTTP 400` |
| 4 | Ce qui entre est contrôlé : titre, catégorie (liste blanche), position | [x] | Titre obligatoire et liste des catégories (`supabase/captures-supabase.sql`, lignes 10 et 14-15). Titre non vide et bornes de la position (`supabase/controles.sql`, lignes 4 à 6), lancé dans SQL Editor : `Success` |
| 5 | L'écriture exige la clé | [x] | `supabase/cle-ecriture.sql` : règle d'insertion qui compare l'en-tête `x-cle` à la clé, lancée dans SQL Editor : `Success`. Même règle pour les photos (`supabase/envoi.sql`). Envoi réussi depuis l'application avec la clé (capture 13, 14/12/2026). Aucun test de refus sur le serveur en ligne |
| 6 | Le type réel d'un fichier reçu est vérifié, et sa taille limitée | [ ] | En partie : le bucket refuse plus de 8 Mo et tout type annoncé autre que JPEG, PNG ou WebP (`supabase/envoi.sql`). Le contenu réel du fichier n'est pas vérifié |
| 7 | Le nom d'un fichier reçu est choisi par le serveur | [ ] | Non tenu : le nom est choisi par l'application (`src/api.js`, `envoyerCapture`) |
| 8 | Le dossier des photos n'exécute rien | [x] | Les photos sont dans un bucket Supabase Storage (stockage de fichiers, sans PHP). `curl -I` sur une image : `HTTP/2 200`, `content-type: image/jpeg` |
| 9 | Une erreur en ligne ne montre ni message de la base, ni chemin de fichier | [ ] | Non tenu : Supabase renvoie le message de la base, par exemple `invalid input syntax for type bigint: "abc"`. Aucun chemin de fichier |
| 10 | Tout passe en https | [x] | Adresses en `https` (`REMISE.md`). Une demande en `http` répond `301` vers `https` |

## Limite connue

La clé d'écriture est écrite dans l'application installée : `.easignore` envoie `.env` à la machine de build d'Expo (jamais à GitHub). Quelqu'un qui démonte l'application peut la lire. Les règles de la base contrôlent ce qui entre, même avec la bonne clé.
