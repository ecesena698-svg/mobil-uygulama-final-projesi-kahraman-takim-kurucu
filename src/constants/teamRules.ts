import type { Character, CharacterStats } from '@/types/character';

// Kişisel kural: öğrenci numarasının son hanesi 1 → kapasite 3, ağırlıklı stat power.
export const TEAM_CAPACITY = 3;
export const WEIGHTED_STAT: keyof CharacterStats = 'power';

// Takım Puanı = takımın dört stat toplamı + ağırlıklı statın toplamı.
// Örnek: Aelthos + Lyra + Ignis → 710 + 235 = 945
export function calculateTeamScore(team: Character[]): number {
  let total = 0;
  for (const character of team) {
    const { power, defense, magic, speed } = character.stats;
    total += power + defense + magic + speed;
    total += character.stats[WEIGHTED_STAT];
  }
  return total;
}
