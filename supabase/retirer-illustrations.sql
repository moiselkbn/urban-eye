-- La base revient à mes cinq catégories (à lancer UNE fois).
alter table public.captures drop constraint captures_categorie_check;

alter table public.captures add constraint captures_categorie_check
  check (categorie in ('stickers', 'enseignes', 'graff', 'wtf', 'drapeaux'));
