# Remise Urban Eye

Prénom : Moïse

## Backend
Choisi : Supabase
Adresse de la liste des captures : https://dmgtlulagnmbfyvigouy.supabase.co/rest/v1/captures?select=*&order=prise_le.asc,id.asc&apikey=sb_publishable_eK_E-zbZCQ7yWmdsNQFOTw_X0LLvyDU
Adresse d'une capture : https://dmgtlulagnmbfyvigouy.supabase.co/rest/v1/captures?select=*&id=eq.3&apikey=sb_publishable_eK_E-zbZCQ7yWmdsNQFOTw_X0LLvyDU

Un identifiant qui n'existe pas renvoie une liste vide (voie Supabase de la séance NT 16).
Ajout d'une capture : `POST` sur `/rest/v1/captures` avec l'en-tête `x-cle` (clé remise sur Teams).

## Carte web
Adresse : https://moiselkbn.github.io/urban-eye/

## Build
Android (test interne Google Play) ou iPhone (TestFlight) : pas encore réalisé
Lien :

## Preuves (facultatif : une vidéo d'une minute au plus, si le build ne permet pas de le voir)
Photo et position :
Envoi d'une capture : fonctionne depuis mon iPhone avec Expo Go (14/12/2026), pas de vidéo

## Bonus réalisés
- Aucun
