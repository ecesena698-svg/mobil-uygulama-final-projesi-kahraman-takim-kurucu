import { Stack } from 'expo-router';

import { CharactersProvider } from '@/context/CharactersContext';
import { TeamProvider } from '@/context/TeamContext';

// Dış katman Stack: karşılama ekranı, sekmeler (tabs) ve sekmelerin üstüne açılan detay.
// Başlıklar ekranların içinde (ScreenHeader) çizildiği için Stack başlığı gizli.
export default function RootLayout() {
  return (
    <CharactersProvider>
      <TeamProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="character/[id]" />
        </Stack>
      </TeamProvider>
    </CharactersProvider>
  );
}
