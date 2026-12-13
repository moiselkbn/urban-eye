import { StyleSheet, Text, View } from 'react-native';
import { contourTexte, polices, tailles } from '../theme';

// React Native ne sait pas cerner un texte. On dessine donc des copies du texte
// dans la couleur du contour, décalées tout autour, puis le texte par-dessus.

// Les décalages : deux cercles (6 px et 3 px) de 16 positions chacun.
const decalages = [];
[contourTexte, contourTexte / 2].forEach((distance) => {
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * 2 * Math.PI;
    decalages.push({ x: distance * Math.cos(angle), y: distance * Math.sin(angle) });
  }
});

const TexteContour = ({ children, couleur, contour, taille = tailles.bouton }) => {
  return (
    <View style={styles.cadre}>
      {decalages.map((d, i) => (
        <Text
          key={i}
          numberOfLines={1}
          style={[
            styles.texte,
            styles.copie,
            { fontSize: taille, color: contour, transform: [{ translateX: d.x }, { translateY: d.y }] },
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
  cadre: {
    // La place du contour autour du texte
    padding: contourTexte,
  },
  copie: {
    position: 'absolute',
    top: contourTexte,
    left: contourTexte,
  },
  texte: {
    fontFamily: polices.bouton,
  },
});

export default TexteContour;
