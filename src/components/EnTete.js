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
    paddingVertical: espace.l,
  },
  logo: {
    // 32 px de haut ; la largeur garde les proportions du logo (924 x 600)
    height: 32,
    width: 32 * (924 / 600),
    resizeMode: 'contain',
  },
  compte: {
    color: couleurs.texteDoux,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
  },
});

export default EnTete;
