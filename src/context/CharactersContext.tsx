import { createContext, useContext, type ReactNode } from 'react';
import { useCharacters } from '@/hooks/use-characters';

type CharactersContextValue = ReturnType<typeof useCharacters>;

const CharactersContext = createContext<CharactersContextValue | null>(null);

// Veri burada bir kez çekilir; liste, detay ve takım ekranları buradan okur.
export function CharactersProvider({ children }: { children: ReactNode }) {
  const value = useCharacters();
  return <CharactersContext value={value}>{children}</CharactersContext>;
}

export function useCharacterData() {
  const context = useContext(CharactersContext);
  if (!context) {
    throw new Error('useCharacterData, CharactersProvider içinde kullanılmalı.');
  }
  return context;
}
