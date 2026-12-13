# Liste de contrôle de sécurité - Urban Eye

Prénom : Moïse
Backend : Supabase
Adresse du serveur en ligne : https://dmgtlulagnmbfyvigouy.supabase.co

Un point est coché (`[x]`) seulement quand sa preuve est écrite à côté.

| # | Point | Coché | Preuve |
|---|---|---|---|
| 1 | Le mot de passe de la base n'est pas dans le dépôt, ni dans son historique | [x] | `git log --all -p \| grep -cE "postgres(ql)?://[a-z]+[^ ]*:[^ ]+@\|mot_de_passe = '[A-Za-z0-9]"` : `0` |
| 2 | La clé d'écriture n'est pas dans le dépôt | [x] | Aucune clé d'écriture n'existe (l'envoi n'est pas fait). Recherche des clés secrètes dans l'historique (`sb_secret_...`, `eyJ...`) : `0`. `.env` ignoré (`.gitignore`, ligne 44). La clé publiable de `REMISE.md` ne permet que de lire |
| 3 | Toute requête qui contient une donnée reçue est préparée | [x] | L'application n'écrit aucune requête SQL : elle passe par l'API de Supabase (`src/api.js`, ligne 44, `encodeURIComponent`). `?id=eq.abc` : `HTTP 400` |
| 4 | Ce qui entre est contrôlé : titre, catégorie (liste blanche), position | [x] | Titre obligatoire et liste des catégories (`supabase/captures-supabase.sql`, lignes 10 et 14-15). Titre non vide et bornes de la position (`supabase/controles.sql`, lignes 4 à 6), lancé dans SQL Editor : `Success` |
| 5 | L'écriture exige la clé | [x] | Sécurité par ligne activée (`supabase/captures-supabase.sql`, ligne 30) avec une seule règle, de lecture (ligne 35). `select policyname, cmd from pg_policies where tablename = 'captures';` : une seule ligne, `SELECT`. Aucune insertion de test n'a été faite |
| 6 | Le type réel d'un fichier reçu est vérifié, et sa taille limitée | [ ] | Pas d'envoi de fichier depuis l'application |
| 7 | Le nom d'un fichier reçu est choisi par le serveur | [ ] | Pas d'envoi de fichier depuis l'application |
| 8 | Le dossier des photos n'exécute rien | [x] | Les photos sont dans un bucket Supabase Storage (stockage de fichiers, sans PHP). `curl -I` sur une image : `HTTP/2 200`, `content-type: image/jpeg` |
| 9 | Une erreur en ligne ne montre ni message de la base, ni chemin de fichier | [ ] | Non tenu : Supabase renvoie le message de la base, par exemple `invalid input syntax for type bigint: "abc"`. Aucun chemin de fichier |
| 10 | Tout passe en https | [x] | Adresses en `https` (`REMISE.md`). Une demande en `http` répond `301` vers `https` |
