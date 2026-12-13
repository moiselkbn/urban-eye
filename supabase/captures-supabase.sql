-- Urban Eye : la table des captures, version Supabase (Postgres).
-- Repris du kit de la séance NT 16, avec mes deux contraintes : la couleur et les drapeaux.
-- À coller tel quel dans Supabase > SQL Editor > New query, puis Run.

-- Rejouable : si on clique deux fois sur Run, la table repart de zéro.
drop table if exists public.captures;

create table public.captures (
    id         bigint generated always as identity primary key,
    titre      text         not null,
    lieu       text         not null,
    prise_le   date         not null,
    -- La base refuse toute catégorie hors de cette liste (drapeaux est la mienne).
    categorie  text         not null
               check (categorie in ('stickers', 'enseignes', 'graff', 'wtf', 'drapeaux')),
    -- Mon champ personnel : la base refuse toute autre valeur.
    couleur    text         not null
               check (couleur in ('rouge', 'bleu', 'jaune', 'noir', 'autre')),
    image      text         not null,           -- l'adresse complète de la photo
    lat        numeric(9,6),                    -- la position, facultative
    lng        numeric(9,6),
    auteur     text         not null default 'demo'
);

-- 1. L'application se présente avec la clé publiable : le rôle « anon ».
--    On l'autorise à LIRE, et à rien d'autre (l'écriture arrivera avec l'envoi).
grant select on public.captures to anon;

-- 2. La sécurité ligne par ligne (RLS)...
alter table public.captures enable row level security;

-- 3. ... et la règle : tout le monde peut lire toutes les lignes.
create policy "Lecture publique des captures"
    on public.captures
    for select
    to anon
    using (true);

-- 4. Les quatre captures de démonstration du kit, avec une couleur.
insert into public.captures (titre, lieu, prise_le, categorie, couleur, image, lat, lng) values
('Chat masqué', 'Rue Haute', '2026-11-04', 'stickers', 'jaune',
 'https://api-amorce.techniques-graphiques.be/photos/59db8115-ffe6-4f6c-8da7-0395755ab752-thumb.jpg', 50.836700, 4.347900),
('Friterie, lettres peintes', 'Place Jourdan', '2026-11-05', 'enseignes', 'rouge',
 'https://api-amorce.techniques-graphiques.be/photos/d2e1f6c3-86d3-4ebe-ace5-9b4173896e6b-thumb.jpg', 50.834100, 4.381200),
('Baleine sur un pignon', 'Quai des Charbonnages', '2026-11-05', 'graff', 'noir',
 'https://api-amorce.techniques-graphiques.be/photos/e42ab917-8d8e-4d4c-b6d0-943e9c6a14ed-thumb.jpg', 50.856700, 4.340300),
('Un fauteuil sur un abribus', 'Avenue Louise', '2026-11-06', 'wtf', 'noir',
 'https://api-amorce.techniques-graphiques.be/photos/4d25e367-f986-4428-a5e9-58af603299fd-thumb.jpg', 50.827900, 4.368200);
