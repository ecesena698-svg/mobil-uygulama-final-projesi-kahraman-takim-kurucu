import type { ImageSourcePropType } from 'react-native';

// Yerel portreler, API'deki karakter id'sine göre eşlenir.
// require() statik olmalı: Metro görselleri derleme sırasında bulur.
const characterImages: Record<number, ImageSourcePropType> = {
  1: require('@/assets/character_media/aelthos.jpeg'),
  2: require('@/assets/character_media/lyra.jpeg'),
  3: require('@/assets/character_media/ignis.jpeg'),
  4: require('@/assets/character_media/seraphina.jpeg'),
  5: require('@/assets/character_media/drakon.jpeg'),
  6: require('@/assets/character_media/cyber.jpeg'),
};

export const badgeShield: ImageSourcePropType = require('@/assets/character_media/badge-shield.png');

// Yerel portre yoksa undefined döner; kart o zaman API görseline veya rol rozetine düşer.
export function getCharacterImage(id: number): ImageSourcePropType | undefined {
  return characterImages[id];
}
