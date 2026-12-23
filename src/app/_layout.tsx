import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { CharactersProvider } from '@/context/CharactersContext';
import { TeamProvider } from '@/context/TeamContext';

SplashScreen.preventAutoHideAsync();

// Dış katman Stack: sekmeler (tabs) ve sekmelerin üstüne açılan detay ekranı.
export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <CharactersProvider>
      <TeamProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <AnimatedSplashOverlay />
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="character/[id]" options={{ title: 'Kahraman Detayı' }} />
          </Stack>
        </ThemeProvider>
      </TeamProvider>
    </CharactersProvider>
  );
}
