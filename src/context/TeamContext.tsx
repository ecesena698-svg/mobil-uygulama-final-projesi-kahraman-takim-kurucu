import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TEAM_CAPACITY, calculateTeamScore } from '@/constants/teamRules';
import type { Character } from '@/types/character';

const STORAGE_KEY = 'team';

// add'in sonucu: başarılıysa ok: true, değilse nedeniyle birlikte ok: false.
type AddResult = { ok: true } | { ok: false; reason: string };

type TeamContextValue = {
  team: Character[];
  score: number;
  isFull: boolean;
  add: (character: Character) => AddResult;
  remove: (id: number) => void;
  clear: () => void;
  isInTeam: (id: number) => boolean;
};

const TeamContext = createContext<TeamContextValue | null>(null);

export function TeamProvider({ children }: { children: ReactNode }) {
  const [team, setTeam] = useState<Character[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Uygulama açılınca kayıtlı takımı AsyncStorage'dan bir kez oku.
  useEffect(() => {
    async function loadTeam() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) setTeam(JSON.parse(saved));
      } catch {
        // Okunamazsa boş takımla devam edilir.
      } finally {
        setLoaded(true);
      }
    }
    loadTeam();
  }, []);

  // Takım her değiştiğinde kaydet. Yükleme bitmeden kaydetmeyiz;
  // yoksa boş takım kayıtlı takımın üstüne yazılır.
  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(team));
    }
  }, [team, loaded]);

  const isFull = team.length >= TEAM_CAPACITY;

  const isInTeam = (id: number) => team.some((c) => c.id === id);

  const add = (character: Character): AddResult => {
    if (isInTeam(character.id)) return { ok: false, reason: 'Bu karakter zaten takımda.' };
    if (isFull) return { ok: false, reason: 'Takım dolu.' };
    setTeam([...team, character]);
    return { ok: true };
  };

  const remove = (id: number) => {
    setTeam(team.filter((c) => c.id !== id));
  };

  const clear = () => {
    setTeam([]);
  };

  const score = calculateTeamScore(team);

  return (
    <TeamContext value={{ team, score, isFull, add, remove, clear, isInTeam }}>
      {children}
    </TeamContext>
  );
}

export function useTeam() {
  const context = useContext(TeamContext);
  if (!context) {
    throw new Error('useTeam, TeamProvider içinde kullanılmalı.');
  }
  return context;
}
