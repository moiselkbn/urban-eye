// Urban Eye : le SEUL fichier qui parle au serveur.
// Les écrans ne connaissent ni son adresse ni la forme de ses réponses :
// ils appellent lireCaptures() et lireCapture(id), et reçoivent des captures
// dans la forme de l'application (id, titre, lieu, date, categorie, image).
// Depuis la NT 16 : mon backend est Supabase. Seul ce fichier a changé.

// L'adresse du projet Supabase et sa clé publiable viennent du fichier .env,
// qui n'entre jamais dans le dépôt. Expo le lit au démarrage : après un
// changement de .env, relancez avec npx expo start --clear.
const ADRESSE = process.env.EXPO_PUBLIC_API_URL;
const CLE_PUBLIABLE = process.env.EXPO_PUBLIC_CLE_SUPABASE;

const TABLE = `${ADRESSE}/rest/v1/captures`;

// La clé publiable est faite pour être dans l'application : elle ne permet que
// ce que les règles de la base autorisent (ici, lire).
const entetes = { apikey: CLE_PUBLIABLE };

// La base donne la date en « 2026-11-04 », l'application l'affiche « 04/11/2026 ».
const dateFrancaise = (date) => date.split('-').reverse().join('/');

// Met une ligne de la table dans la forme attendue par les écrans.
const traduire = (c) => ({
  ...c,
  date: dateFrancaise(c.prise_le),
  image: { uri: c.image },
  photo: { uri: c.image },
});

// Toutes les captures, les plus anciennes d'abord (mon tri).
export const lireCaptures = async () => {
  const reponse = await fetch(`${TABLE}?select=*&order=prise_le.asc,id.asc`, {
    headers: entetes,
  });
  if (!reponse.ok) {
    throw new Error(`Le serveur a répondu ${reponse.status}`);
  }
  const lignes = await reponse.json();
  return lignes.map(traduire);
};

// Une capture, par son id. null : l'écran affiche « Capture introuvable ».
export const lireCapture = async (id) => {
  const reponse = await fetch(`${TABLE}?select=*&id=eq.${encodeURIComponent(id)}`, {
    headers: entetes,
  });
  // 400 : l'id n'est pas un nombre, par exemple /capture/abc
  if (reponse.status === 400) {
    return null;
  }
  if (!reponse.ok) {
    throw new Error(`Le serveur a répondu ${reponse.status}`);
  }
  // Supabase répond toujours une liste : vide, la capture n'existe pas.
  const lignes = await reponse.json();
  return lignes.length === 0 ? null : traduire(lignes[0]);
};
