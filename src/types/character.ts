// API'den (GitHub JSON) gelen karakter verisinin tipi.

export type CharacterStats = {
  power: number;
  defense: number;
  magic: number;
  speed: number;
};

export type Character = {
  id: number;
  name: string;
  role: string; // Örn: 'Savaşçı', 'Büyücü', 'Destek'
  difficulty: string; // Örn: 'Kolay', 'Orta', 'Zor', 'Çok Zor'
  image: string;
  description: string;
  stats: CharacterStats;
};
