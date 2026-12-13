-- Mes captures, à ajouter après captures-supabase.sql (à lancer UNE seule fois).
-- Les images sont dans le bucket public « photos » de Supabase.
-- Les lieux et les positions à Bruxelles sont choisis au hasard.
insert into public.captures (titre, lieu, prise_le, categorie, couleur, image, lat, lng, auteur) values
('Illustration avec mosaïque', 'Rue de Flandre', '2026-12-13', 'graff', 'jaune',
 'https://dmgtlulagnmbfyvigouy.supabase.co/storage/v1/object/public/photos/capture-64.jpg', 50.852000, 4.346000, 'Moïse'),
('Fresque murale', 'Parvis de Saint-Gilles', '2026-12-13', 'graff', 'jaune',
 'https://dmgtlulagnmbfyvigouy.supabase.co/storage/v1/object/public/photos/capture-65.jpg', 50.829600, 4.345800, 'Moïse'),
('Fresque murale sur les NFT', 'Rue Antoine Dansaert', '2026-12-13', 'graff', 'rouge',
 'https://dmgtlulagnmbfyvigouy.supabase.co/storage/v1/object/public/photos/capture-66.jpg', 50.850500, 4.345000, 'Moïse'),
('Ecriteaux de directions d''un zoo', 'Parc du Cinquantenaire', '2026-12-13', 'enseignes', 'autre',
 'https://dmgtlulagnmbfyvigouy.supabase.co/storage/v1/object/public/photos/capture-67.jpg', 50.840500, 4.393000, 'Moïse'),
('Ecriteau de la Satan Street', 'Chaussée d''Ixelles', '2026-12-13', 'wtf', 'autre',
 'https://dmgtlulagnmbfyvigouy.supabase.co/storage/v1/object/public/photos/capture-68.jpg', 50.832000, 4.367000, 'Moïse');
