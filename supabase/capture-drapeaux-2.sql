-- Ma deuxième capture de la catégorie drapeaux (à lancer UNE seule fois).
-- L'image est dans le bucket public « photos ». Lieu et position choisis au hasard à Bruxelles.
insert into public.captures (titre, lieu, prise_le, categorie, couleur, image, lat, lng, auteur) values
('Stickers antifasciste', 'Place Sainte-Catherine', '2026-12-13', 'drapeaux', 'noir',
 'https://dmgtlulagnmbfyvigouy.supabase.co/storage/v1/object/public/photos/capture-drapeau-2.jpg', 50.851000, 4.347800, 'Moïse');
