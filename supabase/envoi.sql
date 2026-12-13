-- L'envoi d'une photo (à lancer dans Supabase > SQL Editor).
-- Avant de cliquer sur Run, remplacez MA-PHRASE par la clé d'écriture.
-- La vraie clé ne s'écrit JAMAIS dans ce fichier : il est sur GitHub.

-- 1. Le bucket « photos » : lecture publique, images seulement, 8 Mo au plus.
update storage.buckets
set public = true,
    file_size_limit = 8388608,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
where id = 'photos';

-- 2. Déposer une photo exige la clé, comme ajouter une capture.
drop policy if exists "Photo avec la cle" on storage.objects;

create policy "Photo avec la cle"
    on storage.objects
    for insert
    to anon
    with check (
        bucket_id = 'photos'
        and current_setting('request.headers', true)::json ->> 'x-cle' = 'MA-PHRASE'
    );

-- 3. Une capture envoyée par l'application porte mon prénom.
alter table public.captures alter column auteur set default 'Moïse';
