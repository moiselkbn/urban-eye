import { useEffect } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, VarelaRound_400Regular } from '@expo-google-fonts/varela-round';
import { couleurs, polices } from '../src/theme';

// L'écran de démarrage reste affiché tant que la police charge
SplashScreen.preventAutoHideAsync();

// Le cadre de tous les écrans : une pile (Stack).
// screenOptions règle la barre de navigation de TOUS les écrans,
// avec les valeurs de theme.js : aucune couleur en dur ici non plus.
export default function Layout() {
  // La police : son nom ici est celui que theme.js utilise
  const [policesChargees, erreurPolices] = useFonts({ VarelaRound_400Regular });

  // Police prête (ou impossible à charger) : on retire l'écran de démarrage
  useEffect(() => {
    if (policesChargees || erreurPolices) {
      SplashScreen.hideAsync();
    }
  }, [policesChargees, erreurPolices]);

  // Rien à l'écran tant que la police n'est pas là
  if (!policesChargees && !erreurPolices) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: couleurs.fond },
        headerTintColor: couleurs.texte,
        headerTitleStyle: { fontFamily: polices.titre },
        headerBackTitleStyle: { fontFamily: polices.texte },
        headerShadowVisible: false,
        headerBackTitle: 'Captures',
      }}
    >
      {/* La grille a déjà son en-tête (EnTete) : pas de barre au-dessus */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      {/* L'écran de la nouvelle capture : son titre dans la barre */}
      <Stack.Screen name="nouvelle" options={{ title: 'Nouvelle capture' }} />
    </Stack>
  );
}
