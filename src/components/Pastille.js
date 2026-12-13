import { StyleSheet, View } from 'react-native';
import { boutons, categories, contourPastille, tailles } from '../theme';
import TexteContour from './TexteContour';

// La pastille d'une catégorie : elle reçoit la clé (stickers, enseignes...)
// et l'écrit avec le même duo de couleurs que son filtre, en plus petit.
const Pastille = ({ categorie }) => {
  return (
    <View style={styles.pastille}>
      <TexteContour
        couleur={boutons[categorie].texte}
        contour={boutons[categorie].contour}
        taille={tailles.petit}
        epaisseur={contourPastille}
      >
        {categories[categorie].label}
      </TexteContour>
    </View>
  );
};

const styles = StyleSheet.create({
  pastille: {
    // La pastille garde la largeur de son mot
    alignSelf: 'flex-start',
  },
});

export default Pastille;
