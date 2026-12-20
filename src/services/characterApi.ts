import type { Character } from '@/types/character';

// Karakter verileri GitHub'daki JSON dosyasından çekilir (mock/yedek veri yok).
export const CHARACTERS_URL =
  'https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json';

// GET isteği atar; sunucu hata kodu döndürürse hata fırlatır.
export async function fetchCharacters(): Promise<Character[]> {
  const response = await fetch(CHARACTERS_URL);
  if (!response.ok) {
    throw new Error(`Sunucu hatası: ${response.status}`);
  }
  const data: Character[] = await response.json();
  return data;
}
