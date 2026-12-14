import { StyleSheet, Text, View } from 'react-native';
import { contourTexte, polices, tailles } from '../theme';

// React Native ne sait pas cerner un texte. On dessine donc des copies du texte
// dans la couleur du contour, décalées tout autour, puis le texte par-dessus.

// Les décalages : deux cercles (l'épaisseur et sa moitié) de 16 positions chacun.
const calculerDecalages = (epaisseur) => {
  const decalages = [];
  [epaisseur, epaisseur / 2].forEach((distance) => {
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * 2 * Math.PI;
      decalages.push({ x: distance * Math.cos(angle), y: distance * Math.sin(angle) });
    }
  });
  return decalages;
};

const TexteContour = ({ children, couleur, contour, taille = tailles.bouton, epaisseur = contourTexte }) => {
  return (
    // La marge intérieure laisse la place au contour.
    // accessibilityLabel : le lecteur d'écran lit le mot une fois, pas ses copies.
    <View style={{ padding: epaisseur }} accessibilityLabel={children}>
      {calculerDecalages(epaisseur).map((d, i) => (
        <Text
          key={i}
          numberOfLines={1}
          style={[
            styles.texte,
            styles.copie,
            {
              top: epaisseur,
              left: epaisseur,
              fontSize: taille,
              color: contour,
              transform: [{ translateX: d.x }, { translateY: d.y }],
            },
          ]}
        >
          {children}
        </Text>
      ))}
      <Text numberOfLines={1} style={[styles.texte, { fontSize: taille, color: couleur }]}>
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  copie: {
    position: 'absolute',
  },
  texte: {
    fontFamily: polices.categorie,
  },
});

export default TexteContour;
