// Urban Eye : votre direction artistique, en un seul endroit.
// Les composants lisent leurs couleurs, leurs polices et leurs espacements ICI,
// jamais en dur. Changer une valeur ici change toute l'application.

// ==========================================
// LES COULEURS
// ==========================================
// Ma palette, exportée de Figma
export const palette = {
  brown: '#423534',
  sapin: '#39573D',
  fluo: '#B9FC00',
  blue: '#229EE5',
  lightBlue: '#B6D4ED',
  red: '#F83531',
  pink: '#FFADDB',
  beige: '#F9E9C5',
  ivory: '#F8F1EB',
};

export const couleurs = {
  fond: palette.ivory,      // le fond de l'écran
  surface: '#FFFFFF',       // le fond d'une carte
  texte: palette.brown,     // le texte principal
  texteDoux: palette.brown, // le texte secondaire : le lieu, la date
  noir: '#000000',          // les mots du choix de couleur
  accent: palette.sapin,    // les détails : la roue de chargement, les liens
};

// Les catégories (filtres et pastilles) : un texte et son contour, sans fond
export const boutons = {
  tout: { texte: palette.blue, contour: palette.fluo },
  stickers: { texte: palette.red, contour: palette.pink },
  enseignes: { texte: palette.pink, contour: palette.blue },
  wtf: { texte: palette.fluo, contour: palette.red },
  graff: { texte: palette.pink, contour: palette.brown },
  drapeaux: { texte: palette.lightBlue, contour: palette.sapin },
};

// L'épaisseur du contour du texte des boutons
export const contourTexte = 6;
// Plus fin pour les pastilles, dont le texte est plus petit
export const contourPastille = 3;

// ==========================================
// LES CINQ CATÉGORIES
// Le nom affiché de chaque catégorie. Ses couleurs sont dans « boutons ».
// ==========================================
export const categories = {
  stickers: { label: 'Stickers' },
  enseignes: { label: 'Enseignes' },
  graff: { label: 'Graff' },
  wtf: { label: 'WTF' },
  // Ma cinquième catégorie
  drapeaux: { label: 'Drapeaux' },
};

// ==========================================
// LES POLICES
// Varela Round (Google Font) partout, chargée dans app/_layout.js.
// Les catégories gardent Arial Rounded MT Bold, fournie par l'iPhone.
// ==========================================
const varela = 'VarelaRound_400Regular'; // le nom passé à useFonts()

export const polices = {
  titre: varela,
  texte: varela,
  texteGras: varela, // Varela Round n'a qu'une graisse
  bouton: varela,
  categorie: 'Arial Rounded MT Bold',
};

// ==========================================
// LES TAILLES, LES ESPACEMENTS, LES ARRONDIS
// ==========================================
export const tailles = {
  petit: 15,
  texte: 18,
  titre: 22,
  bouton: 26,
  grand: 38,
};

export const espace = {
  s: 8,
  m: 16,
  l: 24,
};

export const rayon = 12;
