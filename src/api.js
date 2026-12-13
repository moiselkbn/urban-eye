// Urban Eye : le SEUL fichier qui parle au serveur.
// Les écrans ne connaissent ni son adresse ni la forme de ses réponses :
// ils appellent lireCaptures(), lireCapture(id) et envoyerCapture(), et reçoivent
// des captures dans la forme de l'application (id, titre, lieu, date, categorie, image).
// Depuis la NT 16 : mon backend est Supabase. Seul ce fichier a changé.

// L'adresse du projet Supabase et sa clé publiable viennent du fichier .env,
// qui n'entre jamais dans le dépôt. Expo le lit au démarrage : après un
// changement de .env, relancez avec npx expo start --clear.
const ADRESSE = process.env.EXPO_PUBLIC_API_URL;
const CLE_PUBLIABLE = process.env.EXPO_PUBLIC_CLE_SUPABASE;
// Ma clé d'écriture, exigée par les règles de la base pour ajouter
const CLE_ECRITURE = process.env.EXPO_PUBLIC_CLE_API;

const TABLE = `${ADRESSE}/rest/v1/captures`;

// La clé publiable est faite pour être dans l'application : elle ne permet que
// ce que les règles de la base autorisent (lire ; ajouter avec la clé d'écriture).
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

// La date du jour, comme la base l'attend : « 2026-12-14 »
const dateDuJour = () => {
  const d = new Date();
  const deux = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;
};

// Un POST vers Supabase, avec la clé d'écriture dans l'en-tête x-cle.
// Un échec lève une erreur en français : jamais le message de la base à l'écran.
const poster = async (adresse, entetesEnPlus, corps) => {
  let reponse;
  try {
    reponse = await fetch(adresse, {
      method: 'POST',
      headers: { ...entetes, 'x-cle': CLE_ECRITURE, ...entetesEnPlus },
      body: corps,
    });
  } catch (erreur) {
    throw new Error('le serveur est injoignable, vérifiez la connexion');
  }
  if (!reponse.ok) {
    const detail = await reponse.text();
    // Le détail, dans le terminal d'Expo : pour vous, pas pour l'utilisateur
    console.log('Refus :', reponse.status, detail);
    // Le stockage répond 400 avec « 403 » dans le détail quand la clé est refusée
    if (reponse.status === 401 || reponse.status === 403 || detail.includes('"403"')) {
      throw new Error('la clé d’écriture est refusée');
    }
    throw new Error(`le serveur a répondu ${reponse.status}`);
  }
  return reponse;
};

// Envoyer une nouvelle capture, en deux temps : la photo dans le stockage,
// puis la ligne dans la table. Rend la capture créée.
export const envoyerCapture = async ({ titre, categorie, couleur, lieu, photo, position }) => {
  // 1. La photo arrive en base64 (du texte) : on la retransforme en octets
  const octets = Uint8Array.from(atob(photo.base64), (lettre) => lettre.charCodeAt(0));
  // Un nom unique : l'instant, puis quelques lettres au hasard
  const nom = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  await poster(
    `${ADRESSE}/storage/v1/object/photos/${nom}`,
    { Authorization: `Bearer ${CLE_PUBLIABLE}`, 'Content-Type': 'image/jpeg' },
    octets
  );

  // 2. La ligne, avec l'adresse publique de la photo
  const reponse = await poster(
    TABLE,
    // return=representation : la base renvoie la ligne créée
    { 'Content-Type': 'application/json', Prefer: 'return=representation' },
    JSON.stringify({
      titre,
      lieu,
      prise_le: dateDuJour(),
      categorie,
      couleur,
      image: `${ADRESSE}/storage/v1/object/public/photos/${nom}`,
      // Position refusée : null, la capture part sans position
      lat: position === null ? null : position.lat,
      lng: position === null ? null : position.lng,
    })
  );
  const lignes = await reponse.json();
  return traduire(lignes[0]);
};
