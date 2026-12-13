import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { boutons, categories, contourTexte, couleurs, espace } from '../theme';
import TexteContour from './TexteContour';

// La barre des filtres : « Tout », puis une étiquette par catégorie.
// actif : la clé choisie ('tout', 'stickers'...) ; onChoisir : la fonction à appeler.
const Filtres = ({ actif, onChoisir }) => {
  const cles = ['tout', ...Object.keys(categories)];
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.barre}>
      {cles.map(cle => {
        const choisi = cle === actif;
        const nom = cle === 'tout' ? 'Tout' : categories[cle].label;
        return (
          <Pressable
            key={cle}
            onPress={() => onChoisir(cle)}
            accessibilityRole="button"
            accessibilityLabel={nom}
            accessibilityState={{ selected: choisi }}
          >
            <TexteContour couleur={boutons[cle].texte} contour={boutons[cle].contour}>
              {nom}
            </TexteContour>
            {/* Le trait montre le filtre choisi : jamais la couleur seule */}
            <View style={[styles.trait, choisi && styles.traitChoisi]} />
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  barre: {
    gap: espace.s,
    paddingBottom: espace.m,
  },
  trait: {
    height: 4,
    marginHorizontal: contourTexte,
  },
  traitChoisi: {
    backgroundColor: couleurs.texte,
  },
});

export default Filtres;
