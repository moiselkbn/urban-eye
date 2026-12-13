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
  accent: palette.sapin,    // les détails : la roue de chargement, les liens
};

// Les boutons : un texte et son contour, sans fond
export const boutons = {
  tout: { texte: palette.blue, contour: palette.fluo },
  stickers: { texte: palette.red, contour: palette.pink },
  enseignes: { texte: palette.pink, contour: palette.blue },
  wtf: { texte: palette.fluo, contour: palette.red },
  graff: { texte: palette.pink, contour: palette.brown },
  illustrations: { texte: palette.sapin, contour: palette.fluo },
  drapeaux: { texte: palette.lightBlue, contour: palette.sapin },
};

// L'épaisseur du contour du texte des boutons
export const contourTexte = 6;

// ==========================================
// LES CATÉGORIES
// couleur : le fond de la pastille ; encre : son texte ;
// forme : 'rond' ou 'carre'
// ==========================================
export const categories = {
  stickers: { label: 'Stickers', couleur: '#FFD23F', encre: '#111216', forme: 'rond' },
  enseignes: { label: 'Enseignes', couleur: '#2F6BFF', encre: '#FFFFFF', forme: 'carre' },
  graff: { label: 'Graff', couleur: '#FF4FA3', encre: '#111216', forme: 'rond' },
  wtf: { label: 'WTF', couleur: '#B8FF3C', encre: '#111216', forme: 'carre' },
  illustrations: { label: 'Illustrations', couleur: palette.sapin, encre: palette.ivory, forme: 'carre' },
  // Ma cinquième catégorie : violet, texte blanc (contraste 6,9:1)
  drapeaux: { label: 'Drapeaux', couleur: '#6B2FD9', encre: '#FFFFFF', forme: 'rond' },
};

// ==========================================
// LES POLICES (exercice 5)
// Vides pour l'instant : le téléphone utilise sa police système.
// À l'exercice 5, le nom exact de chaque police, tel que useFonts() la charge.
// ==========================================
export const polices = {
  titre: undefined,
  texte: undefined,
  texteGras: undefined,
  bouton: 'Arial Rounded MT Bold', // fournie par l'iPhone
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
