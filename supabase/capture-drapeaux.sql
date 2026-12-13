-- Ma capture de la catégorie drapeaux (à lancer UNE seule fois).
-- L'image est dans le bucket public « photos ». Lieu et position choisis au hasard à Bruxelles.
insert into public.captures (titre, lieu, prise_le, categorie, couleur, image, lat, lng, auteur) values
('Soirée télé près du sapin', 'Place Flagey', '2026-12-13', 'drapeaux', 'jaune',
 'https://dmgtlulagnmbfyvigouy.supabase.co/storage/v1/object/public/photos/capture-drapeau-1.jpg', 50.827300, 4.372200, 'Moïse');
