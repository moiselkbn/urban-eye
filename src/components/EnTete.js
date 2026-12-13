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
    width: 200,
    height: 130,
    resizeMode: 'contain',
  },
  compte: {
    color: couleurs.texteDoux,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
  },
});

export default EnTete;
