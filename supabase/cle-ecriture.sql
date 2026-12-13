-- L'ajout d'une capture exige ma clé d'écriture, envoyée dans l'en-tête x-cle.
-- Dans le SQL Editor de Supabase, remplacez MA-PHRASE par la clé
-- (16 caractères au moins, sans accent ni apostrophe), puis Run.
-- La vraie clé ne s'écrit JAMAIS dans ce fichier : il est sur GitHub.

drop policy if exists "Ecriture avec la cle" on public.captures;

grant insert on public.captures to anon;

-- Sans en-tête, avec une autre valeur, ou avec une clé trop courte : refus.
create policy "Ecriture avec la cle"
    on public.captures
    for insert
    to anon
    with check (
        length(current_setting('request.headers', true)::json ->> 'x-cle') >= 16
        and current_setting('request.headers', true)::json ->> 'x-cle' = 'MA-PHRASE'
    );
