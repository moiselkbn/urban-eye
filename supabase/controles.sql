-- Contrôles ajoutés à la table captures (à lancer une fois, après captures-supabase.sql).
-- La base refuse une position hors des bornes et un titre vide.
alter table public.captures
  add constraint lat_bornes check (lat between -90 and 90),
  add constraint lng_bornes check (lng between -180 and 180),
  add constraint titre_non_vide check (length(trim(titre)) > 0);
