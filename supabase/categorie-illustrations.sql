-- La base doit aussi accepter la catégorie illustrations (à lancer UNE fois).
-- On remplace la règle des catégories par la même, avec une valeur de plus.
alter table public.captures drop constraint captures_categorie_check;

alter table public.captures add constraint captures_categorie_check
  check (categorie in ('stickers', 'enseignes', 'graff', 'wtf', 'drapeaux', 'illustrations'));
