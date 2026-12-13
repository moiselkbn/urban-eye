import { Image, StyleSheet, Text, View } from 'react-native';
import { couleurs, espace, polices, tailles } from '../theme';

// L'en-tête : le logo de l'application et le nombre de captures affichées.
const EnTete = ({ nombre }) => {
  return (
    <View style={styles.entete}>
      <Image source={require('../assets/logo-urban-eye.png')} style={styles.logo} accessibilityLabel="Urban Eye" />
      <Text style={styles.compte}>{nombre} captures</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  entete: {
    // Le logo à gauche, le compteur à droite, sur la même ligne
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: espace.l,
  },
  logo: {
    // 42 px de haut ; la largeur garde les proportions du logo (924 x 600)
    height: 42,
    width: 42 * (924 / 600),
    resizeMode: 'contain',
  },
  compte: {
    color: couleurs.texteDoux,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
  },
});

export default EnTete;
